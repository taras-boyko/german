export function standaloneOccurrence(sentence, expected) {
  const escaped = expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const expression = new RegExp(`(^|[^\\p{L}\\p{N}])(${escaped})(?=$|[^\\p{L}\\p{N}])`, "giu");
  const matches = [...sentence.matchAll(expression)];
  if (!matches.length) return null;
  const match = matches[matches.length - 1];
  const start = match.index + match[1].length;
  return { start, end: start + match[2].length };
}

export function normalizeAnswer(value, response = {}) {
  let normalized = value.normalize("NFKC").trim()
    .replace(/[⁄∕／]/g, "/")
    .replace(/[\u2018\u2019\u02BC\uFF07]/g, "'")
    .replace(/[\u2010-\u2015\u2212\uFE58\uFE63\uFF0D]/g, "-")
    .replace(/\s+/g, " ")
    .replace(/\s*\/\s*/g, " / ");
  if (!response.punctuationSensitive) normalized = normalized.replace(/[?!.,]+$/g, "");
  if (!response.caseSensitive) normalized = normalized.toLocaleLowerCase();
  return normalized;
}

export function answerMatches(value, card) {
  const actual = normalizeAnswer(value, card.response);
  return card.response.accepted.some(answer => normalizeAnswer(answer, card.response) === actual);
}

export function tokenizeAnswer(value, response) {
  return value.trim().split(/\s+/).filter(Boolean).map(text => ({ text, key: normalizeAnswer(text, response) }));
}

export function diffAnswerTokens(value, expected, response) {
  const actual = tokenizeAnswer(value, response);
  const target = tokenizeAnswer(expected, response);
  const distance = Array.from({ length: actual.length + 1 }, () => Array(target.length + 1).fill(0));
  for (let actualIndex = 0; actualIndex <= actual.length; actualIndex += 1) distance[actualIndex][0] = actualIndex;
  for (let targetIndex = 0; targetIndex <= target.length; targetIndex += 1) distance[0][targetIndex] = targetIndex;
  for (let actualIndex = 1; actualIndex <= actual.length; actualIndex += 1) {
    for (let targetIndex = 1; targetIndex <= target.length; targetIndex += 1) {
      const same = actual[actualIndex - 1].key === target[targetIndex - 1].key;
      distance[actualIndex][targetIndex] = same
        ? distance[actualIndex - 1][targetIndex - 1]
        : Math.min(distance[actualIndex - 1][targetIndex - 1], distance[actualIndex - 1][targetIndex], distance[actualIndex][targetIndex - 1]) + 1;
    }
  }
  const operations = [];
  let actualIndex = actual.length;
  let targetIndex = target.length;
  while (actualIndex || targetIndex) {
    if (actualIndex && targetIndex && actual[actualIndex - 1].key === target[targetIndex - 1].key) {
      operations.unshift({ type: "same", actual: actual[actualIndex - 1] });
      actualIndex -= 1;
      targetIndex -= 1;
      continue;
    }
    const replaceCost = actualIndex && targetIndex ? distance[actualIndex - 1][targetIndex - 1] : Infinity;
    const deleteCost = actualIndex ? distance[actualIndex - 1][targetIndex] : Infinity;
    const insertCost = targetIndex ? distance[actualIndex][targetIndex - 1] : Infinity;
    if (replaceCost <= deleteCost && replaceCost <= insertCost) {
      operations.unshift({ type: "replace", actual: actual[actualIndex - 1], expected: target[targetIndex - 1] });
      actualIndex -= 1;
      targetIndex -= 1;
    } else if (deleteCost <= insertCost) {
      operations.unshift({ type: "delete", actual: actual[actualIndex - 1] });
      actualIndex -= 1;
    } else {
      operations.unshift({ type: "insert", expected: target[targetIndex - 1] });
      targetIndex -= 1;
    }
  }
  return operations;
}

export function inputCopy(card) {
  if (card.type === "recall-reverse") return ["Напишіть відповідь українською", "Відповідь українською..."];
  if (card.response.scope === "sentence") return ["Напишіть повне речення німецькою", "Повне речення німецькою..."];
  if (card.response.scope === "phrase") return ["Напишіть вираз німецькою", "Вираз німецькою..."];
  return ["Напишіть відповідь німецькою", "Відповідь німецькою..."];
}

export function practicePromptParts(prompt) {
  const match = prompt.match(/^(.*(?:\bvon|:))\s+(.+?)([.?!])?$/u);
  return match ? { instruction: match[1], target: match[2] } : null;
}

export function feedbackExample(card) {
  if (card.type === "recall-reverse") return card.example ? { label: "Приклад у контексті", text: card.example, translation: card.exampleTranslation || "" } : { label: "Німецьке слово", text: card.word, translation: "" };
  if (card.type === "recall") return { label: "Приклад у контексті", text: card.example || card.word, translation: card.exampleTranslation || card.translation };
  if (/[.?!]$/.test(card.word.trim())) return { label: "Правильне речення", text: card.word, translation: card.translation };
  if (card.example && !card.example.includes("___")) return { label: "Приклад у контексті", text: card.example, translation: card.exampleTranslation || card.translation };
  return { label: "Правильна відповідь", text: card.response.accepted[0], translation: card.translation };
}

export function translationKey(text) {
  return text.normalize("NFKC").trim().replace(/\s+/g, " ");
}

export function feedbackExplanation(card) {
  if (card.explanation) return card.explanation;
  if (card.type === "cloze") return "Визначте потрібну німецьку форму за контекстом речення.";
  if (card.type === "sentence-build") return "Побудуйте речення з правильним німецьким порядком слів.";
  if (card.type === "recall-reverse") return `Німецьке слово «${card.word}» означає «${card.translation}».`;
  return `Пов’яжіть значення «${card.translation}» з відповіддю «${card.response.accepted[0]}».`;
}

export function feedbackOutcome(card, wasCorrect) {
  const answer = card.response.accepted[0];
  if (wasCorrect) return { tone: "correct", title: `Правильно — ${answer}`, detail: "" };
  return { tone: "incorrect", title: `Не зовсім — ${answer}`, detail: feedbackExplanation(card) };
}

export function practiceSupport(card) {
  return card.practiceSupport || { label: "Контекст", text: card.support || "" };
}
