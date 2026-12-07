import {
  allCardsById,
  canResume,
  recommendedStageIndex,
  samplePass,
  sessionHasProgress,
  stageCoverage,
  stageIsComplete,
  suspendedEntry,
  variantsForStage
} from "./curriculum.js";
import { answerMatches, normalizeAnswer } from "./evaluation.js";
import {
  dateKey,
  lessonStateFrom,
  normalizeContribution,
  recalculateCounters,
  reconcilePendingCompletions,
  sessionKey
} from "./state.js";

export const CARD_PHASES = Object.freeze({
  STUDY: "study",
  PROMPT: "prompt",
  CORRECT: "correct",
  WRONG: "wrong"
});

export function phaseFromSessionStatus(isPractice, status) {
  if (!isPractice) return CARD_PHASES.STUDY;
  if (status === "correct") return CARD_PHASES.CORRECT;
  if (status === "wrong") return CARD_PHASES.WRONG;
  return CARD_PHASES.PROMPT;
}

export function createSessionController({ definitions, getState, writerId, onStateChange, cryptoApi = globalThis.crypto }) {
  let activeDeckId = "w-questions";
  let activeStageIndex = 0;
  let deck = [];
  let index = 0;
  let phase = CARD_PHASES.STUDY;
  let celebrating = false;

  const activeDefinition = () => definitions[activeDeckId];
  const activeStage = () => activeDefinition().stages[activeStageIndex];
  const isPractice = () => phase !== CARD_PHASES.STUDY;
  const isVerified = () => phase === CARD_PHASES.CORRECT;
  const isRevealed = () => phase === CARD_PHASES.WRONG;
  const answerVisualsShown = () => phase !== CARD_PHASES.PROMPT;

  function localContribution() {
    const state = getState();
    if (!state.deviceContributions[writerId]) {
      state.deviceContributions[writerId] = { lessons: {}, activityByDate: {} };
    }
    return state.deviceContributions[writerId];
  }

  function recordAttempt(wasCorrect, isFirstAttempt, newlyMastered) {
    const state = getState();
    const lesson = lessonStateFrom(state, activeDeckId);
    const now = new Date();
    const today = dateKey(now);
    const contribution = localContribution();
    const lessonContribution = contribution.lessons[activeDeckId] || normalizeContribution();
    lessonContribution.attempts += 1;
    if (isFirstAttempt) {
      lessonContribution.firstAttempts += 1;
      if (wasCorrect) lessonContribution.firstAttemptCorrect += 1;
    }
    contribution.lessons[activeDeckId] = lessonContribution;
    const dayContribution = contribution.activityByDate[today] || { attempts: 0, mastered: 0 };
    dayContribution.attempts += 1;
    if (newlyMastered) dayContribution.mastered += 1;
    contribution.activityByDate[today] = dayContribution;
    recalculateCounters(state);
    lesson.lastPracticedAt = now.toISOString();
  }

  function markTarget(stage, targetId) {
    const lesson = lessonStateFrom(getState(), activeDeckId);
    const collection = stage.mode === "input" ? lesson.masteredTargets : lesson.learnedTargets;
    collection[stage.id] = [...new Set([...(collection[stage.id] || []), targetId])];
  }

  function discardSuspendedSession(lessonId, sequenceId) {
    const state = getState();
    if (!suspendedEntry(state, lessonId, sequenceId)) return;
    state.suspendedSessions[sessionKey(lessonId, sequenceId)] = {
      session: null,
      updatedAt: new Date().toISOString()
    };
  }

  function takeSuspendedSession(lessonId, sequenceId) {
    const session = suspendedEntry(getState(), lessonId, sequenceId)?.session;
    if (session) discardSuspendedSession(lessonId, sequenceId);
    return session || null;
  }

  function persistPosition() {
    const state = getState();
    const session = state.activeSession;
    if (!session) return;
    session.order = deck.map(card => card.id);
    session.index = index;
    session.updatedAt = new Date().toISOString();
    state.activeSessionUpdatedAt = session.updatedAt;
    onStateChange();
  }

  function suspendActiveSession(nextLessonId, nextStage) {
    const state = getState();
    const session = state.activeSession;
    if (!session || (session.lessonId === nextLessonId && session.sequenceId === nextStage.id)) return;
    if (session.lessonId === activeDeckId && session.sequenceId === activeDefinition()?.stages[activeStageIndex]?.id && deck.length) {
      persistPosition();
    }
    const now = new Date().toISOString();
    if (sessionHasProgress(session)) {
      state.suspendedSessions[sessionKey(session.lessonId, session.sequenceId)] = {
        session: { ...session, updatedAt: now },
        updatedAt: now
      };
    }
    state.activeSession = null;
    state.activeSessionUpdatedAt = now;
  }

  function restoreSession() {
    const session = getState().activeSession;
    const cards = allCardsById(activeStage());
    deck = session.order.map((id, position) => ({
      ...cards.get(id),
      retry: session.retryPositions?.includes(position)
    }));
    index = Math.min(Number(session.index) || 0, deck.length - 1);
    phase = phaseFromSessionStatus(session.mode === "practice", session.cardStatus?.[String(index)]);
  }

  function createSession() {
    const state = getState();
    const stage = activeStage();
    discardSuspendedSession(activeDeckId, stage.id);
    deck = samplePass(state, activeDeckId, stage);
    index = 0;
    const practice = stage.mode === "input";
    phase = practice ? CARD_PHASES.PROMPT : CARD_PHASES.STUDY;
    const now = new Date().toISOString();
    state.activeSession = {
      lessonId: activeDeckId,
      sequenceId: stage.id,
      mode: practice ? "practice" : "learn",
      order: deck.map(card => card.id),
      index: 0,
      retryQueue: [],
      retryPositions: [],
      answered: {},
      cardStatus: {},
      cardInputs: {},
      passTargetIds: [...new Set(deck.map(card => card.targetId))],
      passMastered: [],
      firstAttemptCorrect: 0,
      firstAttemptTotal: 0,
      startedAt: now,
      updatedAt: now
    };
    state.activeSessionUpdatedAt = now;
    onStateChange();
  }

  function startStageAttempt(forceNew = false) {
    const state = getState();
    const stage = activeStage();
    if (!forceNew && !canResume(state, activeDeckId, stage)) {
      const suspended = takeSuspendedSession(activeDeckId, stage.id);
      if (suspended) {
        const now = new Date().toISOString();
        state.activeSession = { ...suspended, updatedAt: now };
        state.activeSessionUpdatedAt = now;
      }
    }
    if (!forceNew && canResume(state, activeDeckId, stage)) {
      restoreSession();
      onStateChange();
    } else {
      createSession();
    }
  }

  function selectStage(stageIndex, forceNew = false) {
    const stage = activeDefinition().stages[stageIndex];
    suspendActiveSession(activeDeckId, stage);
    activeStageIndex = stageIndex;
    startStageAttempt(forceNew);
  }

  function selectDeck(lessonId, stageId = "", forceNew = false) {
    const stages = definitions[lessonId].stages;
    const requested = stageId ? stages.findIndex(stage => stage.id === stageId) : -1;
    const stageIndex = requested >= 0 ? requested : recommendedStageIndex(definitions, getState(), lessonId);
    suspendActiveSession(lessonId, stages[stageIndex]);
    activeDeckId = lessonId;
    activeStageIndex = stageIndex;
    startStageAttempt(forceNew);
  }

  function resumeInitialSession() {
    const session = getState().activeSession;
    if (!session || !definitions[session.lessonId]) return false;
    const stageIndex = definitions[session.lessonId].stages.findIndex(stage => stage.id === session.sequenceId);
    if (stageIndex < 0) return false;
    activeDeckId = session.lessonId;
    activeStageIndex = stageIndex;
    startStageAttempt();
    return true;
  }

  function clearActiveDeck() {
    deck = [];
    index = 0;
    phase = CARD_PHASES.STUDY;
  }

  function updateDraftInput(value) {
    const session = getState().activeSession;
    if (phase !== CARD_PHASES.PROMPT || !session) return;
    if (!session.cardInputs) session.cardInputs = {};
    if (value) session.cardInputs[String(index)] = value;
    else delete session.cardInputs[String(index)];
    persistPosition();
  }

  function submitAnswer(value) {
    if (phase === CARD_PHASES.CORRECT || phase === CARD_PHASES.WRONG) {
      return { action: "advance" };
    }
    if (!normalizeAnswer(value)) {
      return { action: "empty" };
    }
    const card = deck[index];
    const session = getState().activeSession;
    const wasCorrect = answerMatches(value, card);
    if (!session.cardInputs) session.cardInputs = {};
    session.cardInputs[String(index)] = value;
    const isFirstAttempt = session.answered[card.targetId] === undefined;
    if (isFirstAttempt) {
      session.answered[card.targetId] = wasCorrect;
      session.firstAttemptTotal += 1;
      if (wasCorrect) session.firstAttemptCorrect += 1;
    }
    const newlyMastered = wasCorrect && !session.passMastered.includes(card.targetId);
    recordAttempt(wasCorrect, isFirstAttempt, newlyMastered);
    session.cardStatus[String(index)] = wasCorrect ? "correct" : "wrong";
    if (wasCorrect) {
      phase = CARD_PHASES.CORRECT;
      if (!session.passMastered.includes(card.targetId)) {
        session.passMastered.push(card.targetId);
        markTarget(activeStage(), card.targetId);
      }
      session.retryQueue = session.retryQueue.filter(targetId => targetId !== card.targetId);
    } else {
      phase = CARD_PHASES.WRONG;
      if (!session.retryQueue.includes(card.targetId)) session.retryQueue.push(card.targetId);
      if (!deck.slice(index + 1).some(candidate => candidate.targetId === card.targetId)) {
        const insertAt = Math.min(index + 3, deck.length);
        deck.splice(insertAt, 0, { ...card, retry: true });
        session.retryPositions = session.retryPositions.map(position => (position >= insertAt ? position + 1 : position));
        session.retryPositions.push(insertAt);
        for (const field of ["cardStatus", "cardInputs"]) {
          Object.keys(session[field])
            .map(Number)
            .filter(position => position >= insertAt)
            .sort((a, b) => b - a)
            .forEach(position => {
              session[field][String(position + 1)] = session[field][String(position)];
              delete session[field][String(position)];
            });
        }
      }
    }
    persistPosition();
    return { action: wasCorrect ? "correct" : "wrong", card, wasCorrect };
  }

  function advanceCard() {
    if (celebrating || phase === CARD_PHASES.PROMPT) return { action: "blocked" };
    const stage = activeStage();
    const card = deck[index];
    if (phase === CARD_PHASES.STUDY) markTarget(stage, card.targetId);
    if (index === deck.length - 1) return completePass();
    index += 1;
    phase = phaseFromSessionStatus(isPractice(), getState().activeSession?.cardStatus?.[String(index)]);
    persistPosition();
    return { action: "moved" };
  }

  function previousCard() {
    if (celebrating || index === 0) return { action: "blocked" };
    index -= 1;
    phase = phaseFromSessionStatus(isPractice(), getState().activeSession?.cardStatus?.[String(index)]);
    persistPosition();
    return { action: "moved" };
  }

  function completePass() {
    const state = getState();
    const stage = activeStage();
    const session = state.activeSession;
    if (!session) {
      startStageAttempt(true);
      return { action: "restarted" };
    }
    if (isPractice() && session.retryQueue.length) {
      const cards = allCardsById(stage);
      const repairs = session.retryQueue
        .map(targetId => variantsForStage(stage).find(card => card.targetId === targetId))
        .filter(Boolean);
      if (repairs.length) {
        repairs.forEach(repair => {
          session.retryPositions.push(deck.length);
          deck.push({ ...cards.get(repair.id), retry: true });
        });
        index += 1;
        phase = CARD_PHASES.PROMPT;
        persistPosition();
        return { action: "retry" };
      }
      session.retryQueue = [];
    }
    if (!isPractice()) session.passTargetIds.forEach(targetId => markTarget(stage, targetId));
    const lesson = lessonStateFrom(state, activeDeckId);
    const coverage = stageCoverage(state, activeDeckId, stage);
    const wasComplete = stageIsComplete(state, activeDeckId, stage);
    if (coverage.covered === coverage.total) {
      const collection = stage.mode === "input" ? lesson.masteredPractice : lesson.completedLearn;
      if (!collection.includes(stage.id)) collection.push(stage.id);
      if (stage.mode === "input") {
        const delayDays = session.firstAttemptTotal && session.firstAttemptCorrect / session.firstAttemptTotal >= 0.85 ? 3 : 1;
        lesson.dueAt = new Date(Date.now() + delayDays * 86400000).toISOString();
      }
    }
    const completedAt = new Date().toISOString();
    const pendingCompletion = {
      id: cryptoApi?.randomUUID?.() || `${activeDeckId}:${stage.id}:${completedAt}`,
      lessonId: activeDeckId,
      sequenceId: stage.id,
      session,
      newMastery: !wasComplete && stageIsComplete(state, activeDeckId, stage),
      completedAt
    };
    state.pendingCompletions[pendingCompletion.id] = pendingCompletion;
    reconcilePendingCompletions(state);
    state.activeSession = null;
    state.activeSessionUpdatedAt = completedAt;
    onStateChange();
    return { action: "completed", stage, session, newMastery: pendingCompletion.newMastery };
  }

  function pendingCompletionForDisplay() {
    const state = getState();
    const completion = state.pendingCompletion;
    if (completion?.lessonId) return completion;
    reconcilePendingCompletions(state);
    return state.pendingCompletion;
  }

  function resolveDisplayedCompletion() {
    const state = getState();
    const resolvedId = pendingCompletionForDisplay()?.id;
    const resolvedAt = new Date().toISOString();
    if (resolvedId) {
      state.resolvedCompletions[resolvedId] = resolvedAt;
      delete state.pendingCompletions[resolvedId];
      reconcilePendingCompletions(state);
    }
    celebrating = false;
    onStateChange();
  }

  function previewCard(lessonId, stageIndex, card, status = "") {
    if (lessonId !== undefined) activeDeckId = lessonId;
    if (stageIndex !== undefined) activeStageIndex = stageIndex;
    deck = [card];
    index = 0;
    const practice = activeStage().mode === "input";
    phase = phaseFromSessionStatus(practice, status === "revealed" ? "wrong" : status);
  }

  function previewPracticeCard(card) {
    deck = [card];
    index = 0;
    phase = CARD_PHASES.PROMPT;
  }

  function setActiveLocation(lessonId, stageIndex) {
    activeDeckId = lessonId;
    activeStageIndex = stageIndex;
  }

  return {
    activeDefinition,
    activeStage,
    advanceCard,
    clearActiveDeck,
    isPractice,
    isRevealed,
    isVerified,
    answerVisualsShown,
    pendingCompletionForDisplay,
    persistPosition,
    previewCard,
    previewPracticeCard,
    previousCard,
    resolveDisplayedCompletion,
    takeSuspendedSession,
    resumeInitialSession,
    selectDeck,
    selectStage,
    setActiveLocation,
    startStageAttempt,
    submitAnswer,
    suspendActiveSession,
    updateDraftInput,
    get activeDeckId() { return activeDeckId; },
    get activeStageIndex() { return activeStageIndex; },
    get card() { return deck[index]; },
    get celebrating() { return celebrating; },
    set celebrating(value) { celebrating = Boolean(value); },
    get deck() { return deck; },
    get index() { return index; },
    get phase() { return phase; }
  };
}
