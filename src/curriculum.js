import { counted, legacySequenceAliases, lessonCatalog } from "./catalog.js";
import { standaloneOccurrence } from "./evaluation.js";
import { PASS_SIZE, RECENT_VARIANT_LIMIT, dateKey, lessonStateFrom, sessionKey, stableHash, uniqueStrings } from "./state.js";

export function slugPart(value) {
  return String(value).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
}

export function explicitAnswers(card) {
  const expected = card.answer || card.word;
  if (card.acceptedAnswers) return uniqueStrings(card.acceptedAnswers);
  return [expected];
}

export function decorateDefinitions(rawDefinitions, cardExplanations = {}) {
  const decorated = {};
  Object.entries(rawDefinitions).forEach(([lessonId, rawDefinition]) => {
    const catalog = rawDefinition.catalog || lessonCatalog[lessonId] || { title: rawDefinition.title, outcome: rawDefinition.tip, className: "Практика" };
    const stages = rawDefinition.stages.map(stage => ({
      ...stage,
      cards: stage.cards.map(card => {
        const canonicalTarget = card.answer || card.word;
        const legacyTargetKey = `${canonicalTarget}\u0000${card.translation || ""}\u0000${card.prompt || card.example || ""}`;
        const targetId = card.targetId || `${stage.id}:${slugPart(canonicalTarget)}:${stableHash(legacyTargetKey)}`;
        const type = card.type || (card.practiceType === "sentence" ? "sentence-build" : card.answer ? "cloze" : "recall");
        const variantKey = `${card.prompt || ""}\u0000${card.word}\u0000${card.example || ""}`;
        return {
          ...card,
          id: card.id || `${targetId}:${type}:${stableHash(variantKey)}`,
          targetId,
          type,
          explanation: card.explanation || cardExplanations[targetId],
          promptText: card.promptText || (card.answer ? (card.prompt || card.word) : card.translation),
          response: card.response || {
            mode: "text",
            scope: type === "sentence-build" ? "sentence" : type === "cloze" ? "word" : card.word.includes(" ") ? "phrase" : "word",
            accepted: explicitAnswers(card),
            caseSensitive: Boolean(card.caseSensitive),
            punctuationSensitive: Boolean(card.punctuationSensitive)
          }
        };
      })
    }));
    decorated[lessonId] = {
      ...rawDefinition,
      id: lessonId,
      catalog,
      title: catalog.title,
      label: catalog.title,
      stages
    };
  });
  return decorated;
}

export function contextVariant(card) {
  if (card.practiceVariants === false || card.type === "sentence-build" || card.type === "recall-reverse") return null;
  const sentence = card.answer ? card.word : card.example;
  if (!sentence) return null;
  const match = card.response.accepted
    .map(form => form.replace(/[?!.,]+$/, ""))
    .filter(Boolean)
    .map(form => ({ form, occurrence: standaloneOccurrence(sentence, form) }))
    .find(item => item.occurrence);
  if (!match) return null;
  const { form: expected, occurrence } = match;
  return {
    ...card,
    id: `${card.targetId}:context:${stableHash(`${sentence}\u0000${expected}`)}`,
    type: "cloze",
    promptText: `${sentence.slice(0, occurrence.start)}___${sentence.slice(occurrence.end)}`,
    support: card.support || (card.answer ? "" : card.exampleTranslation || ""),
    response: { ...card.response, scope: expected.includes(" ") ? "phrase" : "word", accepted: [expected] }
  };
}

export function contextualRecallVariant(card) {
  if (card.practiceVariants === false || card.type !== "recall" || !card.exampleTranslation) return null;
  const used = card.example
    ? card.response.accepted.filter(form => standaloneOccurrence(card.example, form.replace(/[?!.,]+$/, "")))
    : [];
  return {
    ...card,
    id: `${card.targetId}:context-recall:${stableHash(card.exampleTranslation)}`,
    promptText: card.translation,
    support: card.exampleTranslation,
    response: used.length ? { ...card.response, accepted: used } : card.response
  };
}

export function variantsForStage(stage) {
  if (stage.mode !== "input") return stage.cards;
  return stage.cards.flatMap(card => [card, contextualRecallVariant(card), contextVariant(card)].filter(Boolean));
}

export function allCardsById(stage) {
  return new Map(variantsForStage(stage).map(card => [card.id, card]));
}

export function fisherYates(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

export function stageTargetIds(stage) {
  return stage.cards.map(card => card.targetId);
}

export function progressTargets(state, lessonId, stage) {
  const lesson = lessonStateFrom(state, lessonId);
  const collection = stage.mode === "input" ? lesson.masteredTargets : lesson.learnedTargets;
  return new Set(collection[stage.id] || []);
}

export function chooseVariant(state, stage, targetVariants) {
  const history = state.recentVariants[stage.id] || [];
  let eligible = targetVariants.filter(card => !history.includes(card.id));
  if (!eligible.length) {
    const targetIds = new Set(targetVariants.map(card => card.id));
    state.recentVariants[stage.id] = history.filter(id => !targetIds.has(id));
    eligible = targetVariants;
  }
  return eligible[Math.floor(Math.random() * eligible.length)];
}

export function samplePass(state, lessonId, stage) {
  const groups = new Map();
  variantsForStage(stage).forEach(card => {
    if (!groups.has(card.targetId)) groups.set(card.targetId, []);
    groups.get(card.targetId).push(card);
  });
  const completed = progressTargets(state, lessonId, stage);
  const uncompleted = fisherYates([...groups.keys()].filter(targetId => !completed.has(targetId)));
  const completedTargets = fisherYates([...groups.keys()].filter(targetId => completed.has(targetId)));
  const selected = [...uncompleted, ...completedTargets].slice(0, Math.min(PASS_SIZE, groups.size));
  const cards = selected.map(targetId => chooseVariant(state, stage, groups.get(targetId)));
  const previousFirst = state.lastPasses[stage.id]?.ids[0];
  let shuffled = fisherYates(cards);
  if (shuffled.length > 1 && shuffled[0].id === previousFirst) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }
  const recent = state.recentVariants[stage.id] || [];
  state.recentVariants[stage.id] = [...recent, ...shuffled.map(card => card.id)].slice(-RECENT_VARIANT_LIMIT);
  state.lastPasses[stage.id] = { ids: shuffled.map(card => card.id), updatedAt: new Date().toISOString() };
  return shuffled;
}

export function stageIsComplete(state, lessonId, stage) {
  const lesson = lessonStateFrom(state, lessonId);
  const completed = stage.mode === "input" ? lesson.masteredPractice : lesson.completedLearn;
  const legacy = legacySequenceAliases[lessonId]?.[stage.progressId];
  return completed.includes(stage.id) || completed.includes(stage.progressId) || Boolean(legacy?.every(id => completed.includes(id)));
}

export function stageCoverage(state, lessonId, stage) {
  const targetIds = new Set(stageTargetIds(stage));
  const covered = [...progressTargets(state, lessonId, stage)].filter(targetId => targetIds.has(targetId)).length;
  return { covered, total: targetIds.size };
}

export function lessonCoverage(definitions, state, lessonId) {
  const lesson = lessonStateFrom(state, lessonId);
  const firstStageByTarget = new Map();
  definitions[lessonId].stages.filter(stage => stage.mode === "input").forEach(stage => {
    new Set(stageTargetIds(stage)).forEach(targetId => {
      if (!firstStageByTarget.has(targetId)) firstStageByTarget.set(targetId, stage);
    });
  });
  let covered = 0;
  let newTargets = 0;
  firstStageByTarget.forEach((stage, targetId) => {
    if ((lesson.masteredTargets[stage.id] || []).includes(targetId)) covered += 1;
    else if (stageIsComplete(state, lessonId, stage)) newTargets += 1;
  });
  return { covered, total: firstStageByTarget.size, newTargets };
}

export function sumCoverage(coverages) {
  return coverages.reduce(
    (sum, item) => ({ covered: sum.covered + item.covered, total: sum.total + item.total, newTargets: sum.newTargets + item.newTargets }),
    { covered: 0, total: 0, newTargets: 0 }
  );
}

export function courseCoverage(definitions, state) {
  return sumCoverage(Object.keys(definitions).map(lessonId => lessonCoverage(definitions, state, lessonId)));
}

export function coveragePercent(coverage) {
  if (!coverage.total) return 0;
  return coverage.covered === coverage.total ? 100 : Math.floor(coverage.covered / coverage.total * 100);
}

export function coverageText(coverage) {
  return `${coverage.covered} з ${counted(coverage.total, "ціль", "цілі", "цілей")}`;
}

export function coverageRemainingNote(coverage) {
  const remaining = coverage.total - coverage.covered;
  return remaining ? ` · залишилось ${counted(remaining, "ціль", "цілі", "цілей")}` : "";
}

export function newTargetsInCompletedStages(definitions, state, lessonId) {
  const lesson = lessonStateFrom(state, lessonId);
  const seen = new Set();
  const stages = new Map();
  for (const stage of definitions[lessonId].stages.filter(item => item.mode === "input")) {
    const targets = [...new Set(stageTargetIds(stage))].filter(target => !seen.has(target));
    targets.forEach(target => seen.add(target));
    const remaining = targets.filter(target => !(lesson.masteredTargets[stage.id] || []).includes(target));
    if (stageIsComplete(state, lessonId, stage) && remaining.length) stages.set(stage.id, remaining.length);
  }
  return stages;
}

export function completedStageWithNewTargets(definitions, state, lessonId) {
  const stages = newTargetsInCompletedStages(definitions, state, lessonId);
  return definitions[lessonId].stages.find(stage => stages.has(stage.id)) || null;
}

export function coverageMasteryNote(definitions, state, lessonId) {
  const coverage = lessonCoverage(definitions, state, lessonId);
  const practiceStages = definitions[lessonId].stages.filter(stage => stage.mode === "input");
  if (coverage.covered < coverage.total || practiceStages.every(stage => stageIsComplete(state, lessonId, stage))) return "";
  return " · урок буде засвоєно після всіх етапів практики";
}

export function suspendedEntry(state, lessonId, sequenceId) {
  const entry = state.suspendedSessions[sessionKey(lessonId, sequenceId)];
  return entry?.session ? entry : null;
}

export function sessionHasProgress(session) {
  return (Number(session.index) || 0) > 0
    || Object.keys(session.cardStatus || {}).length > 0
    || Object.keys(session.cardInputs || {}).length > 0
    || (session.retryQueue || []).length > 0;
}

export function lessonHasOpenAttempt(definitions, state, lessonId) {
  return state.activeSession?.lessonId === lessonId
    || definitions[lessonId].stages.some(stage => suspendedEntry(state, lessonId, stage.id));
}

export function hasPendingCompletionForLesson(state, lessonId) {
  return Object.values(state.pendingCompletions).some(completion => completion.lessonId === lessonId);
}

export function lessonStatus(definitions, state, lessonId) {
  const definition = definitions[lessonId];
  const lesson = lessonStateFrom(state, lessonId);
  const learnStages = definition.stages.filter(stage => stage.mode !== "input");
  const practiceStages = definition.stages.filter(stage => stage.mode === "input");
  const allLearned = learnStages.every(stage => stageIsComplete(state, lessonId, stage));
  const allMastered = practiceStages.length > 0 && practiceStages.every(stage => stageIsComplete(state, lessonId, stage));
  const hasTargetProgress = [...Object.values(lesson.learnedTargets), ...Object.values(lesson.masteredTargets)].some(targets => targets.length);
  const hasProgress = lesson.completedLearn.length || lesson.masteredPractice.length || lesson.attempts || hasTargetProgress || lessonHasOpenAttempt(definitions, state, lessonId) || hasPendingCompletionForLesson(state, lessonId);
  if (!hasProgress) return { key: "new", label: "Не розпочато" };
  if (allMastered && Date.parse(lesson.dueAt || "") <= Date.now()) return { key: "due", label: "Час повторити" };
  if (allMastered) return { key: "mastered", label: "Засвоєно" };
  if (allLearned && practiceStages.length) return { key: "ready", label: "Готово до практики" };
  return { key: "learning", label: "У процесі" };
}

export function recommendedStageIndex(definitions, state, lessonId) {
  const definition = definitions[lessonId];
  const active = state.activeSession;
  if (active?.lessonId === lessonId) {
    const resumed = definition.stages.findIndex(stage => stage.id === active.sequenceId);
    if (resumed >= 0) return resumed;
  }
  const suspended = definition.stages
    .map((stage, stageIndex) => ({ stageIndex, entry: suspendedEntry(state, lessonId, stage.id) }))
    .filter(item => item.entry)
    .sort((a, b) => Date.parse(b.entry.updatedAt) - Date.parse(a.entry.updatedAt))[0];
  if (suspended) return suspended.stageIndex;
  const incomplete = definition.stages.findIndex(stage => !stageIsComplete(state, lessonId, stage));
  if (incomplete >= 0) return incomplete;
  const newWork = completedStageWithNewTargets(definitions, state, lessonId);
  if (newWork) return definition.stages.indexOf(newWork);
  const due = Date.parse(lessonStateFrom(state, lessonId).dueAt || "") <= Date.now();
  if (due) {
    const practice = definition.stages.findIndex(stage => stage.mode === "input");
    if (practice >= 0) return practice;
  }
  return 0;
}

export function actionLabel(definitions, state, lessonId) {
  const status = lessonStatus(definitions, state, lessonId);
  if (lessonHasOpenAttempt(definitions, state, lessonId)) return "Продовжити";
  if (completedStageWithNewTargets(definitions, state, lessonId)?.id === definitions[lessonId].stages[recommendedStageIndex(definitions, state, lessonId)]?.id) {
    return "Практикувати нові цілі";
  }
  if (status.key === "due") return "Повторити зараз";
  if (status.key === "mastered") return "Повторити урок";
  if (status.key === "ready") return "Перейти до практики";
  if (status.key === "learning") return "Продовжити";
  return definitions[lessonId].stages[0].mode === "input" ? "Почати практику" : "Почати вивчення";
}

export function canResume(state, lessonId, stage) {
  const session = state.activeSession;
  if (session?.lessonId !== lessonId || session.sequenceId !== stage.id || session.mode !== (stage.mode === "input" ? "practice" : "learn")) {
    return false;
  }
  const cards = allCardsById(stage);
  return Array.isArray(session.order) && session.order.length > 0 && session.order.every(id => cards.has(id));
}

export function backfillLegacyTargets(definitions, state) {
  let changed = false;
  Object.entries(state.lessons).forEach(([lessonId, lesson]) => {
    if (!definitions[lessonId]) return;
    definitions[lessonId].stages.forEach(stage => {
      if (!stageIsComplete(state, lessonId, stage)) return;
      const collection = stage.mode === "input" ? lesson.masteredTargets : lesson.learnedTargets;
      if (collection[stage.id]) return;
      collection[stage.id] = [...new Set(stageTargetIds(stage))];
      changed = true;
    });
  });
  return changed;
}

export function activitySummary(state) {
  const today = new Date();
  const counts = [];
  for (let offset = 6; offset >= 0; offset -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    counts.push(state.activityByDate[dateKey(date)]?.attempts || 0);
  }
  const totals = Object.values(state.lessons).reduce((summary, lesson) => {
    summary.attempts += lesson.attempts || 0;
    summary.firstAttempts += lesson.firstAttempts || 0;
    summary.correct += lesson.firstAttemptCorrect || 0;
    return summary;
  }, { attempts: 0, firstAttempts: 0, correct: 0 });
  let streak = 0;
  for (let offset = 0; offset < 366; offset += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - offset);
    if (!(state.activityByDate[dateKey(date)]?.attempts)) break;
    streak += 1;
  }
  return { counts, weekly: counts.reduce((sum, count) => sum + count, 0), streak, ...totals };
}

export function lessonAccuracy(lesson) {
  return lesson?.firstAttempts ? Math.round(lesson.firstAttemptCorrect / lesson.firstAttempts * 100) : null;
}

export function relativePracticeTime(timestamp) {
  if (!timestamp) return "Практики ще не було";
  const elapsed = Math.max(0, Date.now() - Date.parse(timestamp));
  const minutes = Math.floor(elapsed / 60000);
  if (minutes < 1) return "Щойно";
  if (minutes < 60) return `${minutes} хв тому`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} год тому`;
  return `${counted(Math.floor(hours / 24), "день", "дні", "днів")} тому`;
}

export function reviewStage(definitions, state, lessonId) {
  const definition = definitions[lessonId];
  return definition.stages.find(stage => stage.mode === "input" && !stageIsComplete(state, lessonId, stage))
    || completedStageWithNewTargets(definitions, state, lessonId)
    || definition.stages.find(stage => stage.mode === "input")
    || definition.stages[0];
}

export function recommendedLesson(definitions, state) {
  const lessons = Object.keys(definitions).map(id => ({
    id,
    status: lessonStatus(definitions, state, id),
    lesson: lessonStateFrom(state, id),
    accuracy: lessonAccuracy(lessonStateFrom(state, id))
  }));
  return lessons.find(item => item.status.key === "due")
    || lessons.filter(item => item.accuracy !== null && !["mastered", "due"].includes(item.status.key)).sort((a, b) => a.accuracy - b.accuracy)[0]
    || lessons.find(item => item.status.key === "new")
    || lessons.sort((a, b) => (Date.parse(a.lesson.lastPracticedAt || "") || 0) - (Date.parse(b.lesson.lastPracticedAt || "") || 0))[0];
}

export function lessonChapters(stages) {
  return stages.reduce((chapters, stage, stageIndex) => {
    const name = stage.chapter || stage.title;
    const last = chapters[chapters.length - 1];
    if (last && last.name === name) last.steps.push({ stage, stageIndex });
    else chapters.push({ name, steps: [{ stage, stageIndex }] });
    return chapters;
  }, []);
}
