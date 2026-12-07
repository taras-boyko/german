const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const { createUiRuntime, descendants } = require("./helpers/runtime.cjs");

const fixtures = JSON.parse(
  readFileSync(join(__dirname, "fixtures/state-parity.json"), "utf8")
);

test("JS state engine matches every shared server parity fixture", () => {
  const { app } = createUiRuntime({ bindListeners: false });

  {
    const c = fixtures.recentVariantsOver100;
    const current = app.normalizeState(c.current);
    const incomingIds = Array.from(
      { length: c.incomingCount },
      (_, i) => `v${String(i + 1).padStart(3, "0")}`
    );
    const incoming = app.normalizeState({
      version: 5,
      lessons: {},
      recentVariants: { [c.sequenceId]: incomingIds },
    });
    const merged = app.mergeState(current, incoming);
    assert.equal(merged.recentVariants[c.sequenceId].length, c.expectedCount);
  }

  {
    const c = fixtures.timezoneTimestamps;
    const merged = app.mergeState(
      app.normalizeState(c.current),
      app.normalizeState(c.incomingOlderWithPlusOffset)
    );
    assert.equal(
      merged.lessons["w-questions"].lastPracticedAt,
      c.expected.lastPracticedAt
    );
    assert.equal(merged.activeSession.sequenceId, c.expected.activeSequenceId);
    assert.equal(merged.suspendedSessions["w-questions::w-practice"].session, null);
  }

  {
    const c = fixtures.deviceContributionsMerge;
    const merged = app.mergeState(
      app.normalizeState(c.current),
      app.normalizeState(c.incoming)
    );
    const lesson = merged.lessons["w-questions"];
    assert.equal(lesson.attempts, c.expected.attempts);
    assert.equal(lesson.firstAttempts, c.expected.firstAttempts);
    assert.equal(lesson.firstAttemptCorrect, c.expected.firstAttemptCorrect);
    assert.deepEqual([...lesson.completedLearn], c.expected.completedLearn);
    assert.deepEqual([...lesson.masteredPractice], c.expected.masteredPractice);
    assert.deepEqual([...lesson.learnedTargets.s1], c.expected.learnedTargetsS1);
    assert.equal(merged.activityByDate["2026-04-01"].attempts, c.expected.day1Attempts);
    assert.equal(merged.activityByDate["2026-04-02"].attempts, c.expected.day2Attempts);
    assert.equal(merged.activityByDate["2026-04-02"].mastered, c.expected.day2Mastered);
  }

  {
    const c = fixtures.pendingCompletionReconciliation;
    const merged = app.mergeState(
      app.normalizeState(c.current),
      app.normalizeState(c.incoming)
    );
    assert.equal(merged.pendingCompletion.id, c.expectedPendingId);
    assert.equal(merged.pendingCompletionUpdatedAt, c.expectedUpdatedAt);
  }
});

test("renderCorrection highlights substituted, missing, and extra tokens accurately", () => {
  const { app, document } = createUiRuntime({ bindListeners: false });
  const container = document.getElementById("correction-text");

  app.renderCorrection("Ich gehe in der Schule", "Ich gehe in die Schule");
  assert.deepEqual(
    descendants(container)
      .filter((node) => node.tagName === "DEL")
      .map((node) => node.textContent),
    ["der"]
  );
  assert.deepEqual(
    descendants(container)
      .filter((node) => node.tagName === "INS")
      .map((node) => node.textContent),
    ["die"]
  );

  app.renderCorrection("Ich gehe Schule", "Ich gehe in die Schule");
  assert.deepEqual(
    descendants(container)
      .filter((node) => node.tagName === "INS")
      .map((node) => node.textContent),
    ["in", "die"]
  );

  app.renderCorrection("Ich gehe heute sehr schnell", "Ich gehe heute");
  assert.deepEqual(
    descendants(container)
      .filter((node) => node.tagName === "DEL")
      .map((node) => node.textContent),
    ["sehr", "schnell"]
  );
});

test("persistState shows sync error after two failures, schedules exponential backoff, and clears on recovery", async () => {
  let fail = true;
  const origError = console.error;
  console.error = () => {};
  try {
    const ui = createUiRuntime({
      fetchImpl: async () => {
        if (fail) return { ok: false, status: 503 };
        return { ok: true, status: 204 };
      },
    });
    const status = ui.document.getElementById("sync-status");

    await ui.app.persistState();
    assert.equal(status.textContent, "");
    assert.equal(ui.timers.length, 1);
    assert.equal(ui.timers[0].delay, 2000);

    await ui.app.persistState();
    assert.equal(status.hidden, false);
    assert.ok(status.textContent.length > 0);
    assert.equal(ui.timers.at(-1).delay, 4000);

    fail = false;
    await ui.app.persistState();
    assert.equal(status.hidden, true);
    assert.equal(status.textContent, "");
  } finally {
    console.error = origError;
  }
});

test("restoreState locks persistence in read-only mode when disk history version is newer", async () => {
  const ui = createUiRuntime({
    fetchImpl: async () => ({
      ok: true,
      status: 200,
      json: async () => ({ version: 99, lessons: {} }),
    }),
  });

  await ui.app.restoreState();
  assert.match(ui.app.compatibilityError, /версію 99/);
  assert.equal(ui.document.getElementById("sync-status").hidden, false);
  assert.match(ui.document.getElementById("sync-status").textContent, /версію 99/);
});

test("celebration dialog traps Tab focus and closes on Escape", () => {
  const ui = createUiRuntime({ lessonId: "indefinite-articles" });
  const modal = ui.document.getElementById("celebration");
  const primary = ui.document.getElementById("completion-primary");
  const secondary = ui.document.getElementById("completion-secondary");
  const library = ui.document.getElementById("completion-library");
  modal.replaceChildren(primary, secondary, library);

  ui.open(0);
  const passLength = ui.app.state.activeSession.order.length;
  for (let step = 0; step < passLength; step += 1) {
    ui.key(" ", ui.document.getElementById("flashcard"));
  }
  assert.equal(ui.app.celebrating, true);
  assert.equal(modal.hidden, false);

  ui.document.activeElement = library;
  const forward = ui.key("Tab", library);
  assert.equal(forward.defaultPrevented, true);
  assert.equal(ui.document.activeElement, primary);

  ui.document.activeElement = primary;
  const backward = ui.key("Tab", primary, { shiftKey: true });
  assert.equal(backward.defaultPrevented, true);
  assert.equal(ui.document.activeElement, library);

  const esc = ui.key("Escape", primary);
  assert.equal(esc.defaultPrevented, true);
  assert.equal(ui.app.celebrating, false);
  assert.equal(modal.hidden, true);
});

test("session controller enforces explicit study, prompt, wrong, and correct card phases", () => {
  const { CARD_PHASES, phaseFromSessionStatus } = require("../src/session.js");
  assert.equal(phaseFromSessionStatus(false, ""), CARD_PHASES.STUDY);
  assert.equal(phaseFromSessionStatus(true, ""), CARD_PHASES.PROMPT);
  assert.equal(phaseFromSessionStatus(true, "correct"), CARD_PHASES.CORRECT);
  assert.equal(phaseFromSessionStatus(true, "wrong"), CARD_PHASES.WRONG);

  const ui = createUiRuntime({ lessonId: "indefinite-articles" });
  ui.open(0);
  assert.equal(ui.app.phase, CARD_PHASES.STUDY);

  ui.open(1);
  assert.equal(ui.app.phase, CARD_PHASES.PROMPT);
  const firstAnswer = ui.app.card.response.accepted[0];

  ui.answer("totally-wrong-answer");
  assert.equal(ui.app.phase, CARD_PHASES.WRONG);

  ui.document.getElementById("continue-button").click();
  assert.equal(ui.app.phase, CARD_PHASES.PROMPT);

  const secondAnswer = ui.app.card.response.accepted[0];
  ui.answer(secondAnswer);
  assert.equal(ui.app.phase, CARD_PHASES.CORRECT);

  ui.document.getElementById("previous-button").click();
  assert.equal(ui.app.phase, CARD_PHASES.WRONG);
  assert.equal(ui.app.card.response.accepted[0], firstAnswer);
});

test("validateDefinitions accepts normalized curriculum and rejects unnormalized cards", () => {
  const { validateDefinitions } = require("../src/curriculum.js");
  const { deckDefinitions } = require("../src/data/index.js");

  assert.strictEqual(validateDefinitions(deckDefinitions), deckDefinitions);

  assert.throws(
    () =>
      validateDefinitions({
        broken: {
          id: "broken",
          catalog: { title: "Broken" },
          stages: [{ id: "s1", cards: [{ word: "Haus" }] }],
        },
      }),
    /Unnormalized card in broken\/s1/
  );
});


