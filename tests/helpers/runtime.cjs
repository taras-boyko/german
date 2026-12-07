const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const vm = require("node:vm");
const { createApp } = require("../../src/ui/app.js");

const ROOT = join(__dirname, "../..");
const scriptSource = readFileSync(join(ROOT, "script.js"), "utf8");

let cachedScriptBundle = null;
function loadScriptBundle() {
  if (!cachedScriptBundle) {
    const context = vm.createContext({});
    vm.runInContext(
      `${scriptSource}
      globalThis.__bundle = {
        deckDefinitions,
        cardExplanations,
        frequencyScale,
        localPrepositionScenes,
      };`,
      context
    );
    cachedScriptBundle = structuredClone(context.__bundle);
  }
  return cachedScriptBundle;
}

function descendants(element) {
  return (element.children || []).flatMap((child) => [child, ...descendants(child)]);
}

function createFakeDom() {
  const elements = new Map();
  let activeElement = null;

  class FakeElement {
    constructor(tag = "div") {
      this.tagName = tag.toUpperCase();
      this.children = [];
      this.attributes = {};
      this.dataset = {};
      this.listeners = {};
      this.className = "";
      this.innerHTML = "";
      this.hidden = false;
      this.disabled = false;
      if (tag === "details") this.open = false;
      this.value = "";
      this.text = "";
      this.style = {
        properties: {},
        setProperty(name, value) {
          this.properties[name] = String(value);
        },
      };
      this.classList = {
        contains: (name) => this.className.split(/\s+/).filter(Boolean).includes(name),
        toggle: (name, force) => {
          const enabled = force === undefined ? !this.classList.contains(name) : Boolean(force);
          const list = this.className.split(/\s+/).filter((item) => item && item !== name);
          if (enabled) list.push(name);
          this.className = list.join(" ");
          return enabled;
        },
        add: (name) => this.classList.toggle(name, true),
        remove: (name) => this.classList.toggle(name, false),
      };
    }

    get parentElement() {
      return this.parent || (this.parent = new FakeElement());
    }

    set parentElement(value) {
      this.parent = value;
    }

    get textContent() {
      return this.text + this.children.map((child) => child.textContent).join("");
    }

    set textContent(value) {
      this.text = value == null ? "" : String(value);
      this.children = [];
    }

    append(...children) {
      this.children.push(
        ...children.flatMap((child) =>
          child && child.tagName === "#DOCUMENT-FRAGMENT" ? child.children : [child]
        )
      );
    }

    appendChild(child) {
      this.append(child);
      return child;
    }

    replaceChildren(...children) {
      this.text = "";
      this.children = [];
      this.append(...children);
    }

    setAttribute(name, value) {
      this.attributes[name] = String(value);
    }

    getAttribute(name) {
      return this.attributes[name] ?? null;
    }

    addEventListener(name, listener) {
      this.listeners[name] = listener;
    }

    focus(options) {
      activeElement = this;
      this.focusOptions = options;
    }

    select() {}

    scrollIntoView(options) {
      this.scrollOptions = options;
    }

    closest(selector) {
      if (selector && selector.startsWith("#")) {
        const id = selector.slice(1);
        return this.id === id ? this : null;
      }
      return ["BUTTON", "A", "INPUT"].includes(this.tagName) ? this : null;
    }

    querySelectorAll(selector) {
      if (selector === "button" || selector === "button:not([disabled])" || selector.includes("button")) {
        return descendants(this).filter(
          (child) => child.tagName === "BUTTON" && !child.hidden && !child.disabled
        );
      }
      return [];
    }

    click() {
      this.listeners.click?.({
        target: this,
        currentTarget: this,
        preventDefault() {},
        stopPropagation() {},
      });
    }
  }

  const document = {
    get activeElement() {
      return activeElement;
    },
    set activeElement(value) {
      activeElement = value;
    },
    listeners: {},
    createElement: (tag) => new FakeElement(tag),
    createDocumentFragment: () => new FakeElement("#document-fragment"),
    createTextNode: (text) => ({ textContent: String(text) }),
    getElementById(id) {
      if (!elements.has(id)) {
        const tag =
          id === "verification-input"
            ? "input"
            : id === "deck-guide-disclosure"
              ? "details"
              : id.endsWith("-button") ||
                  id.startsWith("completion-") ||
                  id === "bookmark" ||
                  id === "guide-toggle" ||
                  id === "new-practice-portion" ||
                  id === "lesson-library"
                ? "button"
                : "div";
        const element = new FakeElement(tag);
        element.id = id;
        element.parentElement = new FakeElement();
        elements.set(id, element);
      }
      return elements.get(id);
    },
    querySelector(selector) {
      if (selector.startsWith("#")) return document.getElementById(selector.slice(1));
      return document.getElementById(selector);
    },
    querySelectorAll(selector) {
      if (selector === ".nav-item") {
        return ["library", "practice", "progress"].map((view) => {
          const element = document.getElementById(`nav-${view}`);
          element.dataset.view = view;
          return element;
        });
      }
      if (selector === ".view") {
        return ["library", "practice", "progress"].map((view) =>
          document.getElementById(`${view}-view`)
        );
      }
      return [];
    },
    addEventListener(name, listener) {
      this.listeners[name] = listener;
    },
  };

  return { document, Element: FakeElement, elements };
}

function createStorage(initial = new Map()) {
  const map = initial instanceof Map ? initial : new Map(Object.entries(initial));
  return {
    map,
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
  };
}

function createUiRuntime(options = {}) {
  const {
    saved = new Map(),
    fetchImpl,
    lessonId,
    bindListeners = true,
    stubCorrection = false,
    stubLessonPath = false,
    stubPageTitle = false,
  } = options;
  const { document, Element, elements } = createFakeDom();
  const requests = [];
  const timers = [];
  let nextTimerId = 1;
  const localStore = createStorage(saved);
  const sessionStore = createStorage(new Map());

  const windowObj = {
    scrollTo() {},
    addEventListener() {},
    setTimeout(callback, delay) {
      const id = nextTimerId++;
      timers.push({ id, callback, delay, cleared: false });
      return id;
    },
    clearTimeout(id) {
      const timer = timers.find((item) => item.id === id);
      if (timer) timer.cleared = true;
    },
  };

  const bundle = loadScriptBundle();
  const app = createApp({
    rawDefinitions: bundle.deckDefinitions,
    cardExplanations: bundle.cardExplanations,
    document,
    window: windowObj,
    Element,
    localStorage: localStore,
    sessionStorage: sessionStore,
    crypto: { randomUUID },
    console,
    requestAnimationFrame: (callback) => callback(),
    matchMedia: () => ({ matches: true }),
    fetch:
      fetchImpl ||
      (async (url, opts) => {
        requests.push({ url, ...opts });
        return { ok: true, status: 204, json: async () => ({}) };
      }),
    bindListeners,
    autoStart: false,
  });

  app.scenes = bundle.localPrepositionScenes;
  app.frequencyScale = bundle.frequencyScale;
  app.cardExplanations = bundle.cardExplanations;

  function key(pressedKey, target = document.getElementById("verification-input"), extra = {}) {
    let defaultPrevented = false;
    document.listeners.keydown?.({
      key: pressedKey,
      target,
      shiftKey: Boolean(extra.shiftKey),
      preventDefault() {
        defaultPrevented = true;
      },
    });
    return { defaultPrevented };
  }

  function answer(value) {
    const input = document.getElementById("verification-input");
    input.value = value;
    input.listeners.input?.({ target: input });
    key("Enter");
  }

  function open(stageIndex, targetLessonId = lessonId) {
    assert.ok(targetLessonId, "open() requires a lessonId");
    document.getElementById("nav-library").click();
    const article = descendants(document.getElementById("section-grid")).find(
      (item) =>
        item.tagName === "ARTICLE" &&
        descendants(item).some(
          (child) =>
            child.tagName === "H4" &&
            child.textContent === app.definitions[targetLessonId].title
        )
    );
    assert.ok(article, "lesson must be discoverable in the library");
    article.children.at(-1).click();
    if (stageIndex !== undefined) {
      const row = document.getElementById("lesson-steps").children[Math.floor(stageIndex / 2)];
      row.children[1].children[stageIndex % 2].click();
    }
  }

  return {
    app,
    elements,
    document,
    window: windowObj,
    saved: localStore.map,
    requests,
    timers,
    key,
    answer,
    open,
    descendants,
  };
}

function loadRawDeckDefinitions() {
  return loadScriptBundle().deckDefinitions;
}

module.exports = {
  ROOT,
  loadScriptBundle,
  descendants,
  createFakeDom,
  createStorage,
  createUiRuntime,
  loadRawDeckDefinitions,
};
