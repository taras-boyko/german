import { genderLabels } from "../catalog.js";
import { diffAnswerTokens, practicePromptParts, standaloneOccurrence } from "../evaluation.js";

const maxChunkLength = 20;

export const ruleVisualKinds = ["structure", "auxiliary", "frequency", "clocks", "scenes", "pictures"];

export const auxiliaryChoices = [
  {
    verb: "sein",
    text: "рух A → B або зміна стану",
    icon: '<svg viewBox="0 0 44 30" focusable="false"><circle cx="6" cy="22" r="4" fill="currentColor"/><path d="M10 22C18 6 28 6 34 14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="4 3"/><path d="M36 4l4 10h-8z" fill="currentColor"/></svg>'
  },
  {
    verb: "haben",
    text: "дія з об’єктом / без руху",
    icon: '<svg viewBox="0 0 44 30" focusable="false"><rect x="14" y="6" width="16" height="16" rx="3" fill="currentColor"/><path d="M6 26h32" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>'
  }
];

const structureLabels = {
  first: ["Поз. 1", "Позиція 1"],
  verb: ["Дієсл. 2", "Відмінюване дієслово на 2-му місці"],
  middle: ["Середина", "Середина речення"],
  end: ["Кінець", "Кінець речення"],
  link: ["Сполучник", "Сполучник підрядного речення"]
};
const verbFirstLabel = ["Дієсл. 1", "Відмінюване дієслово на 1-му місці"];
const verbPartRoles = new Set(["verb", "end"]);

export function textSpan(doc, text, className = "") {
  const span = doc.createElement("span");
  if (className) span.className = className;
  span.textContent = text;
  return span;
}

export function germanSpan(doc, text, className) {
  return Object.assign(textSpan(doc, text, className), { lang: "de" });
}

export function fitChars(text) {
  return Math.max(1, ...String(text).split(/\s+/).map(word => word.length));
}

export function setFitChars(element, chars) {
  element.style.setProperty("--fit-chars", String(chars));
}

export function slashRuns(doc, text, chunks = false) {
  const segments = text.split(" / ");
  if (segments.length < 2) return { nodes: null, chars: fitChars(text) };
  const suffix = segmentIndex => (segmentIndex < segments.length - 1 ? " /" : "");
  const whole = chunks && segments.every((segment, segmentIndex) => `${segment}${suffix(segmentIndex)}`.length <= maxChunkLength);
  const nodes = [];
  const runs = [];
  segments.forEach((segment, segmentIndex) => {
    const cut = whole ? 0 : segment.lastIndexOf(" ") + 1;
    const run = `${segment.slice(cut)}${suffix(segmentIndex)}`;
    if (segmentIndex) nodes.push(textSpan(doc, " "));
    if (cut) nodes.push(textSpan(doc, segment.slice(0, cut)));
    if (run) {
      nodes.push(textSpan(doc, run, "text-run"));
      runs.push(run);
    }
  });
  return { nodes, chars: Math.max(fitChars(text), ...runs.map(run => run.length)) };
}

export function sceneArt(scene) {
  const arrow = (path, head) => (scene.motion ? `<path d="${path}" class="scene-arrow"/><path d="${head}" class="scene-arrow-head"/>` : "");
  const scenes = {
    drawer: `<ellipse cx="120" cy="111" rx="75" ry="7" class="scene-shadow"/><rect x="55" y="24" width="130" height="78" rx="12" class="scene-cabinet"/><rect x="68" y="61" width="104" height="33" rx="7" class="scene-drawer"/><path d="M108 72h24" class="scene-line"/><g transform="rotate(-7 120 71)"><rect x="91" y="57" width="51" height="25" rx="4" class="scene-book"/><path d="M99 57v25" class="scene-detail"/></g>${arrow("M34 41c22-8 39-1 56 18", "M80 52l12 8-14 3")}`,
    wall: `<path d="M37 102V25c0-6 5-11 11-11h144c6 0 11 5 11 11v77" class="scene-room"/><path d="M31 103h178" class="scene-floor"/><rect x="89" y="30" width="62" height="49" rx="6" class="scene-frame"/><rect x="97" y="38" width="46" height="33" rx="3" class="scene-picture"/><circle cx="108" cy="48" r="5" class="scene-sun"/><path d="M99 68l13-13 9 8 8-12 12 17" class="scene-mountain"/><path d="M178 103V75m-11 28V83m22 20V88" class="scene-plant"/>${arrow("M47 72c12-22 28-31 43-28", "M80 38l13 5-9 10")}`,
    newspaper: '<ellipse cx="121" cy="109" rx="78" ry="7" class="scene-shadow"/><path d="M43 72h154l-10 18H53z" class="scene-table"/><path d="M64 89l-7 25m118-25 8 25" class="scene-line"/><g transform="rotate(-5 119 65)"><rect x="85" y="49" width="68" height="31" rx="3" class="scene-paper"/><path d="M94 58h23m-23 7h48m-48 7h37" class="scene-detail"/><rect x="124" y="56" width="19" height="8" rx="2" class="scene-photo"/></g>',
    table: `<ellipse cx="121" cy="109" rx="78" ry="7" class="scene-shadow"/><path d="M43 72h154l-10 18H53z" class="scene-table"/><path d="M64 89l-7 25m118-25 8 25" class="scene-line"/><path d="M105 44h31l8 28H97z" class="scene-vase"/><path d="M112 44c-5-12-2-21 4-27m11 27c7-10 8-20 4-28m-15 14c-8-7-15-8-20-6m35 6c8-7 15-8 20-6" class="scene-stem"/><circle cx="94" cy="23" r="6" class="scene-flower"/><circle cx="154" cy="23" r="6" class="scene-flower"/><circle cx="116" cy="15" r="6" class="scene-flower"/><circle cx="132" cy="14" r="6" class="scene-flower"/>${arrow("M39 38c21-13 43-9 61 7", "M89 38l13 8-14 5")}`,
    bed: `<path d="M34 108h174" class="scene-floor"/><path d="M48 76h145v28H48z" class="scene-bed"/><path d="M55 57h127c6 0 11 5 11 11v8H48V64c0-4 3-7 7-7z" class="scene-sheet"/><rect x="58" y="61" width="43" height="12" rx="6" class="scene-pillow"/><path d="M58 76v32m122-32v32" class="scene-line"/><path d="M120 13v25" class="scene-cord"/><path d="M103 39h34l-7 17h-20z" class="scene-lamp"/><path d="M108 58l-10 13m24-13v13m10-13 10 13" class="scene-glow"/>${arrow("M62 27c17-9 29-7 42 6", "M94 27l12 7-13 5")}`,
    chair: `<ellipse cx="122" cy="111" rx="73" ry="7" class="scene-shadow"/><rect x="92" y="28" width="57" height="49" rx="8" class="scene-chair"/><path d="M99 77l-8 34m50-34 9 34" class="scene-line"/><path d="M75 96c7-15 32-19 47-6l-3 14H79z" class="scene-dog"/><circle cx="86" cy="87" r="10" class="scene-dog"/><path d="M77 80l-8-8m23 8 5-9m18 19c9-8 18-6 21 1" class="scene-line"/><circle cx="83" cy="85" r="1.8" class="scene-eye"/>${arrow("M40 87c15-14 27-15 39-8", "M68 73l13 6-11 8")}`,
    "house-front": `<ellipse cx="122" cy="112" rx="96" ry="8" class="scene-shadow"/><path d="M64 55l57-40 57 40v53H64z" class="scene-house"/><path d="M54 57l67-48 67 48" class="scene-roof"/><rect x="108" y="75" width="27" height="33" rx="3" class="scene-door"/><rect x="76" y="67" width="21" height="20" rx="3" class="scene-window"/><rect x="146" y="67" width="21" height="20" rx="3" class="scene-window"/><path d="M32 92h59v9H32zM38 101v12m47-12v12" class="scene-bench"/><path d="M30 84h63" class="scene-bench"/>${arrow("M20 67c10 4 18 10 23 20", "M36 78l8 11-13-1")}`,
    "house-behind": `<path d="M22 99c39-18 75-18 109-4 31 13 59 12 88-3" class="scene-road"/><g class="scene-car-behind"><path d="M151 67h55l13 18v15h-76V82z" class="scene-car"/><path d="M164 67l10-14h23l9 14" class="scene-car-window"/><circle cx="160" cy="100" r="8" class="scene-wheel"/><circle cx="204" cy="100" r="8" class="scene-wheel"/></g><path d="M51 58l62-43 62 43v53H51z" class="scene-house"/><path d="M41 60l72-51 72 51" class="scene-roof"/><rect x="99" y="77" width="28" height="34" rx="3" class="scene-door"/><rect x="63" y="68" width="22" height="20" rx="3" class="scene-window"/><path d="M35 111h159" class="scene-floor"/>${arrow("M204 30c-17-9-34-5-45 12", "M166 34l-9 10 13 2")}`,
    people: `<ellipse cx="122" cy="112" rx="79" ry="7" class="scene-shadow"/><path d="M57 94h129v9H57zM67 103v10m108-10v10" class="scene-bench"/><circle cx="96" cy="43" r="14" class="scene-person-one"/><path d="M75 91c2-25 10-39 21-39s19 14 21 39" class="scene-person-one"/><circle cx="146" cy="43" r="14" class="scene-person-two"/><path d="M125 91c2-25 10-39 21-39s19 14 21 39" class="scene-person-two"/><path d="M79 60l-11 20m95-20 12 20" class="scene-line"/>${arrow("M34 50c16-11 30-10 43 1", "M68 44l11 7-12 6")}`,
    windows: `<path d="M32 108V24c0-6 5-11 11-11h154c6 0 11 5 11 11v84" class="scene-room"/><rect x="47" y="31" width="48" height="56" rx="6" class="scene-window"/><rect x="145" y="31" width="48" height="56" rx="6" class="scene-window"/><path d="M71 31v56M47 59h48m74-28v56m-24-28h48" class="scene-window-line"/><rect x="106" y="43" width="29" height="39" rx="5" class="scene-frame"/><path d="M112 75l7-11 6 6 5-9" class="scene-mountain"/>${arrow("M117 106c0-10 1-17 3-24", "M115 91l5-11 6 11")}`,
    bag: `<ellipse cx="121" cy="111" rx="62" ry="7" class="scene-shadow"/><path d="M71 56h99l-9 52H80z" class="scene-bag"/><path d="M99 56c0-28 43-28 43 0" class="scene-handle"/><g transform="rotate(-18 122 77)"><circle cx="116" cy="76" r="9" class="scene-key-ring"/><path d="M124 76h27m-9 0v7m7-7v5" class="scene-key"/></g>${arrow("M47 46c17-8 35-4 49 10", "M86 49l12 8-13 4")}`,
    sofa: `<ellipse cx="121" cy="111" rx="83" ry="7" class="scene-shadow"/><path d="M47 63h148v44H47z" class="scene-sofa"/><path d="M60 50h122c10 0 18 8 18 18H42c0-10 8-18 18-18z" class="scene-cushion"/><path d="M65 67v40m110-40v40" class="scene-line"/><circle cx="120" cy="31" r="13" class="scene-person-one"/><path d="M99 68c2-22 10-34 21-34s19 12 21 34" class="scene-person-one"/><path d="M102 58L88 78m50-20 14 20" class="scene-line"/>${arrow("M33 35c19-10 39-7 61 5", "M83 33l13 8-14 5")}`
  };
  return scenes[scene.kind] || "";
}

export function sceneMarkup(art) {
  return `<rect width="240" height="128" rx="18" class="scene-background"/>${art}`;
}

export function formSegments(parts) {
  const { stem, ending = "", vowel } = parts;
  const pieces = vowel
    ? [[stem.slice(0, vowel.start), "stem"], [stem.slice(vowel.start, vowel.end), "vowel"], [stem.slice(vowel.end), "stem"]]
    : [[stem, "stem"]];
  return [...pieces, [ending, "ending"]].filter(([text]) => text).map(([text, part]) => ({ text, part }));
}

export function formNodes(doc, parts, gender = "") {
  if (!parts.ending && !parts.vowel) return [textSpan(doc, parts.stem)];
  const classes = { stem: "form-stem", vowel: "form-vowel", ending: `form-ending${gender ? ` gender-${gender}` : ""}` };
  return formSegments(parts).map(segment => textSpan(doc, segment.text, classes[segment.part]));
}

export function nounEntries(noun) {
  const entries = [{ article: noun.article, word: noun.word, gender: noun.gender }];
  if (noun.plural) entries.push({ article: noun.plural.article || "die", word: noun.plural.word, gender: "plural" });
  return entries;
}

export function nounPhrase(entry) {
  return `${entry.article} ${entry.word}`;
}

export function nounLineShown(card, answerVisualsShown) {
  const noun = card.noun;
  if (!noun) return false;
  if (answerVisualsShown || noun.givenInPractice) return true;
  const words = [...nounEntries(noun).map(entry => entry.word), noun.exampleWord, noun.plural?.exampleWord].filter(Boolean);
  return !card.response.accepted.some(answer => words.some(word => standaloneOccurrence(answer, word)));
}

export function headwordNoun(card, isPractice) {
  const headingIsWord = card.type === "recall-reverse" || !isPractice;
  return headingIsWord && Boolean(card.noun) && card.word === nounEntries(card.noun).map(nounPhrase).join(" / ");
}

export function genderDot(doc, gender) {
  const dot = doc.createElement("span");
  dot.className = `gender-dot gender-${gender}`;
  dot.setAttribute("aria-hidden", "true");
  return dot;
}

export function nounEntryNodes(doc, noun, entryNodes) {
  return nounEntries(noun).flatMap((entry, entryIndex) => {
    const nodes = entryNodes(entry);
    if (!entryIndex) return nodes;
    const separator = textSpan(doc, "/", "noun-gender-separator");
    separator.setAttribute("aria-hidden", "true");
    return [separator, ...nodes];
  });
}

export function grammarTable(doc, table, variant) {
  const element = doc.createElement("table");
  const head = doc.createElement("tr");
  const highlighted = (row, column) => (table.highlights || []).some(cell => cell.row === row && cell.column === column);
  element.className = `grammar-table ${variant}`;
  head.append(doc.createElement("td"), ...table.columns.map(column => {
    const cell = doc.createElement("th");
    cell.setAttribute("scope", "col");
    cell.className = column.gender ? `gender-${column.gender}` : "";
    if (column.title) {
      const abbreviation = doc.createElement("abbr");
      abbreviation.title = column.title;
      abbreviation.textContent = column.label;
      cell.append(abbreviation);
    } else cell.textContent = column.label;
    return cell;
  }));
  element.append(head, ...table.rows.map((row, rowIndex) => {
    const line = doc.createElement("tr");
    const label = doc.createElement("th");
    label.setAttribute("scope", "row");
    if (row.gender) label.append(genderDot(doc, row.gender));
    if (row.title) {
      const abbreviation = doc.createElement("abbr");
      abbreviation.title = row.title;
      abbreviation.textContent = row.label;
      label.append(abbreviation);
    } else label.append(textSpan(doc, row.label));
    line.append(label, ...row.cells.map((value, columnIndex) => {
      const cell = doc.createElement("td");
      const gender = row.gender || table.columns[columnIndex].gender;
      const changed = highlighted(rowIndex, columnIndex);
      cell.className = [gender ? `gender-${gender}` : "", changed ? "changed" : "", value === "—" ? "empty" : ""].filter(Boolean).join(" ");
      const content = changed ? doc.createElement("mark") : cell;
      if (typeof value === "string") content.textContent = value;
      else content.append(...formNodes(doc, value, gender));
      if (changed) cell.append(content);
      return cell;
    }));
    return line;
  }));
  return element;
}

export function endingLabel(cell) {
  return cell.ending ? `-${cell.ending}` : "—";
}

export function auxiliaryList(doc, activeVerb) {
  const list = doc.createElement("ul");
  list.className = "auxiliary-choices";
  list.append(...auxiliaryChoices.map(choice => {
    const item = doc.createElement("li");
    const icon = doc.createElement("span");
    const text = doc.createElement("span");
    const verb = textSpan(doc, choice.verb, "auxiliary-verb");
    const active = choice.verb === activeVerb;
    item.className = `auxiliary-choice aux-${choice.verb}${active ? " active" : ""}`;
    if (active) item.setAttribute("aria-current", "true");
    icon.className = "auxiliary-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = choice.icon;
    verb.lang = "de";
    text.className = "auxiliary-text";
    text.append(verb, textSpan(doc, choice.text, "auxiliary-rule"));
    item.append(icon, text);
    return item;
  }));
  return list;
}

export function structureSentence(doc, structure) {
  const sentence = doc.createElement("div");
  sentence.className = "structure-sentence";
  sentence.append(...structure.flatMap((clause, clauseIndex) => {
    const list = doc.createElement("ol");
    list.className = "structure-clause";
    list.append(...clause.map((slot, slotIndex) => {
      const item = doc.createElement("li");
      const text = textSpan(doc, slot.text, "structure-text");
      const label = doc.createElement("abbr");
      const [short, title] = slot.role === "verb" && slotIndex === 0 ? verbFirstLabel : structureLabels[slot.role];
      item.className = `structure-slot slot-${slot.role}${verbPartRoles.has(slot.role) ? " verb-part" : ""}`;
      text.lang = "de";
      label.className = "structure-label";
      label.title = title;
      label.textContent = short;
      item.append(text, label);
      return item;
    }));
    if (!clauseIndex) return [list];
    const comma = textSpan(doc, ",", "structure-comma");
    comma.setAttribute("aria-hidden", "true");
    return [comma, list];
  }));
  return sentence;
}

export function frequencyScaleNode(doc, frequency, labelled) {
  const active = frequency.scale[frequency.active];
  const scale = doc.createElement("div");
  const track = doc.createElement("div");
  const fill = doc.createElement("span");
  scale.className = `frequency-scale${labelled ? " labelled" : ""}`;
  scale.style.setProperty("--frequency", `${active ? active.percent : 100}%`);
  track.className = "frequency-track";
  track.setAttribute("aria-hidden", "true");
  fill.className = "frequency-fill";
  track.append(fill, ...frequency.scale.filter(step => step.percent > 0 && step.percent < 100).map(step => {
    const tick = doc.createElement("span");
    tick.className = "frequency-tick";
    tick.style.setProperty("--at", `${step.percent}%`);
    return tick;
  }));
  if (active) {
    const marker = doc.createElement("span");
    marker.className = "frequency-marker";
    track.append(marker);
  }
  scale.append(track);
  if (labelled) {
    const steps = doc.createElement("ol");
    steps.className = "frequency-steps";
    steps.lang = "de";
    steps.append(...frequency.scale.map((step, stepIndex) => {
      const item = doc.createElement("li");
      item.className = `frequency-step${stepIndex === frequency.active ? " active" : ""}`;
      item.style.setProperty("--at", `${step.percent}%`);
      item.textContent = step.word;
      if (stepIndex === frequency.active) item.setAttribute("aria-current", "true");
      return item;
    }));
    scale.append(steps);
  } else {
    const ends = doc.createElement("div");
    ends.className = "frequency-ends";
    ends.setAttribute("aria-hidden", "true");
    ends.append(textSpan(doc, "0 %"), textSpan(doc, "100 %"));
    scale.append(ends);
  }
  return scale;
}

export function clockReading({ hour, minute }) {
  const current = hour % 12 || 12;
  const next = current % 12 + 1;
  const span = (from, to, count, text) => ({
    from,
    to,
    text: `${count === 15 ? "¼ години" : count === 30 ? "½ години" : `${count} хв`} ${text}`
  });
  if (!minute) return { from: 0, to: 0, text: `рівно ${current}` };
  if (minute <= 20) return span(0, minute, minute, `після ${current}`);
  if (minute < 30) return span(minute, 30, 30 - minute, `до пів на ${next}`);
  if (minute === 30) return span(0, 30, 30, `до ${next}`);
  if (minute < 40) return span(30, minute, minute - 30, `після пів на ${next}`);
  return span(minute, 60, 60 - minute, `до ${next}`);
}

export function clockPoint(minutes, radius) {
  const angle = minutes / 30 * Math.PI;
  return [60 + radius * Math.sin(angle), 60 - radius * Math.cos(angle)].map(value => +value.toFixed(2));
}

export function clockLine(className, minutes, inner, outer) {
  const [x1, y1] = clockPoint(minutes, inner);
  const [x2, y2] = clockPoint(minutes, outer);
  return `<line class="${className}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
}

export function clockFace(doc, clock, explained) {
  const reading = clockReading(clock);
  const time = `${clock.hour}:${String(clock.minute).padStart(2, "0")}`;
  const face = doc.createElement("div");
  const radius = 53;
  const [fromX, fromY] = clockPoint(reading.from, radius);
  const [toX, toY] = clockPoint(reading.to, radius);
  const sector = explained && reading.to > reading.from
    ? `<path class="clock-sector" d="M60 60L${fromX} ${fromY}A${radius} ${radius} 0 ${reading.to - reading.from > 30 ? 1 : 0} 1 ${toX} ${toY}Z"/>`
    : "";
  const ticks = Array.from({ length: 12 }, (_, hour) => clockLine(`clock-tick${hour % 3 ? "" : " major"}`, hour * 5, hour % 3 ? 48 : 45, 53)).join("");
  const numbers = [12, 3, 6, 9].map(number => {
    const [x, y] = clockPoint(number % 12 * 5, 37);
    return `<text class="clock-number" x="${x}" y="${y}">${number}</text>`;
  }).join("");
  const hands = clockLine("clock-hand clock-hand-hour", clock.hour % 12 * 5 + clock.minute / 12, 0, 28)
    + clockLine("clock-hand clock-hand-minute", clock.minute, 0, 44);
  face.className = "clock-face";
  face.innerHTML = `<svg viewBox="0 0 120 120" role="img" aria-label="Годинник показує ${time}${explained ? `: ${reading.text}` : ""}" focusable="false"><circle class="clock-ring" cx="60" cy="60" r="56"/>${sector}${ticks}${hands}${numbers}<circle class="clock-center" cx="60" cy="60" r="3.5"/></svg>`;
  return face;
}

export function pictureImage(doc, picture, size) {
  const image = doc.createElement("img");
  image.setAttribute("src", `assets/icons/${picture}.svg`);
  image.setAttribute("alt", "");
  image.setAttribute("width", String(size));
  image.setAttribute("height", String(size));
  image.setAttribute("draggable", "false");
  return image;
}

export function ruleVisualTexts(visual) {
  if (visual.structure) {
    const clauses = visual.structure.map(clause => clause.map(slot => slot.text).filter(Boolean).join(" "));
    return [...visual.structure.flat().map(slot => slot.text), ...clauses, clauses.join(", ")];
  }
  if (visual.auxiliary) return auxiliaryChoices.flatMap(choice => [choice.verb, choice.text]);
  if (visual.frequency) return visual.frequency.scale.map(step => step.word);
  if (visual.clocks) return visual.clocks.flatMap(clock => [clock.text, clockReading(clock).text]);
  if (visual.scenes) return visual.scenes.flatMap(scene => [scene.text, scene.cue || ""]);
  if (visual.pictures) {
    return visual.pictures.flatMap(item => (
      item.noun
        ? [...nounEntries(item.noun).map(nounPhrase), nounEntries(item.noun).map(nounPhrase).join(" / ")]
        : [item.word]
    ));
  }
  return [];
}

function ruleVisualItem(doc, ...nodes) {
  const item = doc.createElement("li");
  item.className = "guide-visual-item";
  item.append(...nodes);
  return item;
}

export function ruleVisual(doc, visual) {
  const kind = ruleVisualKinds.find(key => visual[key]);
  const figure = doc.createElement("figure");
  figure.className = `guide-rule-visual guide-visual-${kind}`;
  if (kind === "structure") {
    figure.append(structureSentence(doc, visual.structure));
    return figure;
  }
  if (kind === "auxiliary") {
    figure.append(auxiliaryList(doc, visual.auxiliary.verb));
    return figure;
  }
  if (kind === "frequency") {
    figure.append(frequencyScaleNode(doc, visual.frequency, true));
    return figure;
  }
  const list = doc.createElement("ul");
  list.className = "guide-visual-items";
  if (kind === "clocks") {
    list.append(...visual.clocks.map(clock => ruleVisualItem(
      doc,
      clockFace(doc, clock, true),
      germanSpan(doc, clock.text, "guide-visual-text"),
      textSpan(doc, clockReading(clock).text, "guide-visual-reading")
    )));
  }
  if (kind === "scenes") {
    list.append(...visual.scenes.map(scene => {
      const art = doc.createElement("span");
      const nodes = [art];
      art.className = "guide-visual-scene";
      art.innerHTML = `<svg viewBox="0 0 240 128" aria-hidden="true" focusable="false">${sceneMarkup(sceneArt(scene))}</svg>`;
      if (scene.cue) nodes.push(germanSpan(doc, scene.cue, "guide-visual-cue"));
      return ruleVisualItem(doc, ...nodes, germanSpan(doc, scene.text, "guide-visual-text"));
    }));
  }
  if (kind === "pictures") {
    list.append(...visual.pictures.map(item => {
      const label = doc.createElement("span");
      label.className = "guide-visual-label";
      if (item.noun) {
        label.append(...nounEntryNodes(doc, item.noun, entry => [genderDot(doc, entry.gender), germanSpan(doc, nounPhrase(entry), "guide-visual-text")]));
      } else {
        label.append(germanSpan(doc, item.word, "guide-visual-text"));
      }
      return ruleVisualItem(doc, pictureImage(doc, item.picture, 48), label);
    }));
  }
  figure.append(list);
  return figure;
}

export function exampleFocus(text, card) {
  const marks = [];
  const noun = card.noun;
  const parts = card.answerParts;
  const auxiliary = card.auxiliary;
  const add = (word, tone, form = {}) => {
    const occurrence = word && standaloneOccurrence(text, word);
    if (!occurrence || marks.some(mark => occurrence.start < mark.end && mark.start < occurrence.end)) return false;
    marks.push({ ...occurrence, ...form, tone });
    return true;
  };
  if (parts) add(`${parts.stem}${parts.ending}`, noun ? `gender-${noun.gender}` : "", { ending: parts.ending, vowel: parts.vowel });
  if (noun) {
    add(noun.exampleWord, `gender-${noun.gender}`);
    add(noun.plural?.exampleWord, "gender-plural");
  }
  if (auxiliary && !add(auxiliary.form, `aux-${auxiliary.verb}`)) add(auxiliary.verb, `aux-${auxiliary.verb}`);
  return marks.sort((left, right) => left.start - right.start);
}

export function renderCardScene(doc, card, { answerVisualsShown }) {
  const scene = card.scene && { ...card.scene, motion: card.scene.motion && (!card.cueAfterCheck || answerVisualsShown) };
  const art = scene ? sceneArt(scene) : "";
  doc.getElementById("card-illustration").hidden = !art;
  doc.getElementById("flashcard").classList.toggle("illustrated-card", Boolean(art));
  if (art) doc.getElementById("card-illustration-art").innerHTML = `<title>Ілюстрація просторового розташування</title>${sceneMarkup(art)}`;
}

export function renderNounGender(doc, card, { isPractice, answerVisualsShown }) {
  const line = doc.getElementById("noun-gender");
  const shown = nounLineShown(card, answerVisualsShown);
  line.hidden = !shown;
  if (!shown) {
    line.replaceChildren();
    return;
  }
  const labelsOnly = headwordNoun(card, isPractice);
  line.classList.toggle("labels-only", labelsOnly);
  line.replaceChildren(...nounEntryNodes(doc, card.noun, entry => {
    const label = textSpan(doc, genderLabels[entry.gender], `noun-gender-label gender-${entry.gender}`);
    return labelsOnly ? [label] : [genderDot(doc, entry.gender), Object.assign(textSpan(doc, nounPhrase(entry), "noun-gender-word"), { lang: "de" }), label];
  }));
}

export function renderCardParadigm(doc, card, { answerVisualsShown }) {
  const figure = doc.getElementById("card-paradigm");
  const paradigm = card.paradigm;
  const shown = Boolean(paradigm) && answerVisualsShown;
  figure.hidden = !shown;
  if (!shown) {
    figure.replaceChildren();
    return;
  }
  const row = paradigm.rows[paradigm.active.row];
  const caption = doc.createElement("figcaption");
  const strip = doc.createElement("ol");
  caption.textContent = [row.title || row.label, paradigm.title].filter(Boolean).join(" · ");
  strip.className = paradigm.forms ? "case-strip forms" : "case-strip";
  if (paradigm.forms) setFitChars(strip, Math.max(...row.cells.map(cell => `${cell.stem}${cell.ending || ""}`.length)));
  strip.append(...row.cells.map((cell, columnIndex) => {
    const column = paradigm.columns[columnIndex];
    const tile = doc.createElement("li");
    const ending = doc.createElement("span");
    const label = doc.createElement("span");
    const active = columnIndex === paradigm.active.column;
    tile.className = ["case-tile", column.gender ? `gender-${column.gender}` : "", active ? "active" : ""].filter(Boolean).join(" ");
    ending.className = "case-tile-ending";
    ending.lang = "de";
    if (paradigm.forms) ending.append(...formNodes(doc, cell, column.gender));
    else ending.textContent = endingLabel(cell);
    label.className = "case-tile-label";
    label.lang = "de";
    label.textContent = column.label;
    tile.append(ending, label);
    if (active) tile.setAttribute("aria-current", "true");
    return tile;
  }));
  figure.replaceChildren(caption, strip);
}

export function renderCardAuxiliary(doc, card, { answerVisualsShown }) {
  const figure = doc.getElementById("card-auxiliary");
  const auxiliary = card.auxiliary;
  const shown = Boolean(auxiliary) && answerVisualsShown;
  figure.hidden = !shown;
  if (!shown) {
    figure.replaceChildren();
    return;
  }
  const caption = doc.createElement("figcaption");
  caption.textContent = "Perfekt · haben чи sein";
  figure.replaceChildren(caption, auxiliaryList(doc, auxiliary.verb));
}

export function renderCardStructure(doc, card, { answerVisualsShown }) {
  const figure = doc.getElementById("card-structure");
  const structure = card.structure;
  const shown = Boolean(structure) && answerVisualsShown;
  figure.hidden = !shown;
  if (!shown) {
    figure.replaceChildren();
    return;
  }
  const caption = doc.createElement("figcaption");
  caption.textContent = "Порядок слів";
  figure.replaceChildren(caption, structureSentence(doc, structure));
}

export function renderCardFrequency(doc, card, { answerVisualsShown }) {
  const figure = doc.getElementById("card-frequency");
  const frequency = card.frequency;
  figure.hidden = !frequency;
  if (!frequency) {
    figure.replaceChildren();
    return;
  }
  const labelled = answerVisualsShown;
  const active = frequency.scale[frequency.active];
  const percent = `≈ ${active.percent} %`;
  const caption = doc.createElement("figcaption");
  if (labelled) {
    const word = textSpan(doc, active.word, "frequency-word");
    word.lang = "de";
    caption.append(word, doc.createTextNode(` · ${percent}`));
  } else {
    caption.textContent = `${percent} часу`;
  }
  figure.replaceChildren(caption, frequencyScaleNode(doc, frequency, labelled));
}

export function renderCardClock(doc, card, { answerVisualsShown }) {
  const figure = doc.getElementById("card-clock");
  const clock = card.clock;
  figure.hidden = !clock;
  if (!clock) {
    figure.replaceChildren();
    return;
  }
  const explained = answerVisualsShown;
  const face = clockFace(doc, clock, explained);
  if (!explained) {
    figure.replaceChildren(face);
    return;
  }
  const caption = doc.createElement("figcaption");
  caption.textContent = clockReading(clock).text;
  figure.replaceChildren(face, caption);
}

export function renderCardPicture(doc, card) {
  const figure = doc.getElementById("card-picture");
  figure.hidden = !card.picture;
  if (!card.picture) {
    figure.dataset.picture = "";
    figure.replaceChildren();
    return;
  }
  if (figure.dataset.picture === card.picture && figure.children.length) return;
  figure.dataset.picture = card.picture;
  figure.replaceChildren(pictureImage(doc, card.picture, 96));
}

export function renderCardVisuals(doc, card, context) {
  renderCardScene(doc, card, context);
  renderCardClock(doc, card, context);
  renderCardPicture(doc, card);
  renderNounGender(doc, card, context);
  renderCardFrequency(doc, card, context);
  renderCardParadigm(doc, card, context);
  renderCardAuxiliary(doc, card, context);
  renderCardStructure(doc, card, context);
}

export function renderStudyHeadword(doc, card, { isPractice }) {
  const headword = doc.getElementById("question-word");
  const parts = card.answerParts;
  const runs = slashRuns(doc, card.word);
  const occurrence = parts && standaloneOccurrence(card.word, `${parts.stem}${parts.ending}`);
  if (occurrence) {
    const before = card.word.slice(0, occurrence.start);
    const after = card.word.slice(occurrence.end);
    const beforeRuns = slashRuns(doc, before);
    const context = before && textSpan(doc, beforeRuns.nodes ? "" : before, "form-context");
    if (beforeRuns.nodes) context.append(...beforeRuns.nodes);
    headword.replaceChildren(...[context, ...formNodes(doc, parts, card.noun?.gender), after && textSpan(doc, after, "form-context")].filter(Boolean));
  } else if (headwordNoun(card, isPractice)) {
    const entries = nounEntries(card.noun);
    const units = entries.map((entry, entryIndex) => `${nounPhrase(entry)}${entryIndex < entries.length - 1 ? " /" : ""}`);
    headword.replaceChildren(...entries.flatMap((entry, entryIndex) => {
      const group = textSpan(doc, "", "headword-noun");
      group.lang = "de";
      group.append(genderDot(doc, entry.gender), textSpan(doc, units[entryIndex]));
      return entryIndex ? [textSpan(doc, " "), group] : [group];
    }));
    setFitChars(headword, Math.max(...units.map(unit => unit.length + 1)));
    return;
  } else if (runs.nodes) {
    headword.replaceChildren(...runs.nodes);
  } else {
    headword.textContent = card.word;
  }
  setFitChars(headword, runs.chars);
}

export function renderPracticePrompt(doc, card) {
  const prompt = doc.getElementById("question-word");
  const parts = card.type === "recall-reverse" ? null : practicePromptParts(card.promptText);
  const target = slashRuns(doc, parts ? parts.target : card.promptText, card.type === "sentence-build");
  setFitChars(prompt, target.chars);
  if (!parts) {
    if (target.nodes) prompt.replaceChildren(...target.nodes);
    else prompt.textContent = card.promptText;
    return;
  }
  const instruction = doc.createElement("span");
  const targetElement = doc.createElement("span");
  instruction.className = "practice-prompt-instruction";
  instruction.textContent = parts.instruction;
  targetElement.className = "practice-prompt-target";
  if (target.nodes) targetElement.replaceChildren(...target.nodes);
  else targetElement.textContent = parts.target;
  prompt.replaceChildren(instruction, targetElement);
}

export function renderExample(doc, text, card) {
  const example = doc.getElementById("example");
  const marks = exampleFocus(text, card);
  if (!marks.length) {
    example.textContent = text;
    return;
  }
  const nodes = [];
  let cursor = 0;
  for (const mark of marks) {
    if (mark.start > cursor) nodes.push(textSpan(doc, text.slice(cursor, mark.start)));
    const word = text.slice(mark.start, mark.end);
    const focus = textSpan(doc, "", `example-focus${mark.tone ? ` ${mark.tone}` : ""}`);
    const classes = { stem: "", vowel: "example-vowel", ending: "example-ending" };
    if (mark.ending || mark.vowel) {
      focus.append(...formSegments({
        stem: word.slice(0, word.length - (mark.ending || "").length),
        ending: mark.ending,
        vowel: mark.vowel
      }).map(segment => textSpan(doc, segment.text, classes[segment.part])));
    } else {
      focus.textContent = word;
    }
    nodes.push(focus);
    cursor = mark.end;
  }
  if (cursor < text.length) nodes.push(textSpan(doc, text.slice(cursor)));
  example.replaceChildren(...nodes);
}

export function renderCorrection(doc, value, expected, response) {
  const operations = diffAnswerTokens(value, expected, response);
  const fragment = doc.createDocumentFragment();
  const appendToken = (token, className) => {
    const element = doc.createElement("span");
    element.className = `correction-token ${className}`;
    element.textContent = token.text;
    fragment.appendChild(element);
  };
  operations.forEach((operation, operationIndex) => {
    if (operationIndex) fragment.appendChild(doc.createTextNode(" "));
    if (operation.type === "same") appendToken(operation.actual, "same");
    if (operation.type === "delete") {
      const element = doc.createElement("del");
      element.className = "correction-token wrong";
      element.textContent = operation.actual.text;
      fragment.appendChild(element);
    }
    if (operation.type === "insert") {
      const element = doc.createElement("ins");
      element.className = "correction-token right";
      element.textContent = operation.expected.text;
      fragment.appendChild(element);
    }
    if (operation.type === "replace") {
      const change = doc.createElement("span");
      change.className = "correction-change";
      const wrong = doc.createElement("del");
      wrong.className = "correction-token wrong";
      wrong.textContent = operation.actual.text;
      const arrow = doc.createElement("span");
      arrow.className = "correction-arrow";
      arrow.textContent = "→";
      const right = doc.createElement("ins");
      right.className = "correction-token right";
      right.textContent = operation.expected.text;
      change.append(wrong, arrow, right);
      fragment.appendChild(change);
    }
  });
  doc.getElementById("correction-text").replaceChildren(fragment);
}
