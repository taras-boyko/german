export const STATE_VERSION = 5;
export const PASS_SIZE = 7;
export const RECENT_VARIANT_LIMIT = 1000;
export const STATE_STORAGE_KEY = "german-learning-state-v5";
export const PREVIOUS_STATE_STORAGE_KEYS = ["german-learning-state-v4", "german-learning-state-v3"];
export const DEVICE_STORAGE_KEY = "german-learning-device-id";
export const WRITER_STORAGE_KEY = "german-learning-writer-id";
export const HISTORY_ENDPOINT = "/api/lesson-history";

export function emptyState() {
  return {
    version: STATE_VERSION,
    lessons: {},
    activeSession: null,
    activeSessionUpdatedAt: null,
    suspendedSessions: {},
    pendingCompletion: null,
    pendingCompletionUpdatedAt: null,
    pendingCompletions: {},
    resolvedCompletions: {},
    recentVariants: {},
    lastPasses: {},
    activityByDate: {},
    baseline: { lessons: {}, activityByDate: {} },
    deviceContributions: {}
  };
}

export function stableHash(value) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash = Math.imul(hash ^ value.charCodeAt(index), 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function uniqueStrings(value) {
  return Array.isArray(value) ? [...new Set(value.filter(item => typeof item === "string"))] : [];
}

export function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function sessionKey(lessonId, sequenceId) {
  return `${lessonId}::${sequenceId}`;
}

export function normalizeContribution(value = {}) {
  return {
    attempts: Number(value.attempts) || 0,
    firstAttempts: Number(value.firstAttempts) || 0,
    firstAttemptCorrect: Number(value.firstAttemptCorrect) || 0
  };
}

export function normalizeLessonState(value = {}) {
  return {
    completedLearn: uniqueStrings(value.completedLearn),
    masteredPractice: uniqueStrings(value.masteredPractice),
    learnedTargets: Object.fromEntries(Object.entries(value.learnedTargets || {}).map(([id, targets]) => [id, uniqueStrings(targets)])),
    masteredTargets: Object.fromEntries(Object.entries(value.masteredTargets || {}).map(([id, targets]) => [id, uniqueStrings(targets)])),
    attempts: Number(value.attempts) || 0,
    firstAttempts: Number(value.firstAttempts) || Number(value.attempts) || 0,
    firstAttemptCorrect: Number(value.firstAttemptCorrect) || 0,
    lastPracticedAt: typeof value.lastPracticedAt === "string" ? value.lastPracticedAt : null,
    dueAt: typeof value.dueAt === "string" ? value.dueAt : null
  };
}

export function lessonStateFrom(state, lessonId) {
  if (!state.lessons[lessonId]) state.lessons[lessonId] = normalizeLessonState();
  return state.lessons[lessonId];
}

export function populateBaseline(state) {
  Object.entries(state.lessons).forEach(([lessonId, lesson]) => {
    state.baseline.lessons[lessonId] = {
      attempts: lesson.attempts,
      firstAttempts: lesson.firstAttempts,
      firstAttemptCorrect: lesson.firstAttemptCorrect
    };
  });
  Object.entries(state.activityByDate).forEach(([date, stats]) => {
    state.baseline.activityByDate[date] = { ...stats };
  });
  return state;
}

export function reconcilePendingCompletions(state) {
  Object.entries(state.pendingCompletions).forEach(([id, completion]) => {
    if (Date.parse(state.resolvedCompletions[id] || "") >= Date.parse(completion.completedAt || "")) {
      delete state.pendingCompletions[id];
    }
  });
  const pending = Object.values(state.pendingCompletions).sort((a, b) => Date.parse(b.completedAt || "") - Date.parse(a.completedAt || ""))[0] || null;
  state.pendingCompletion = pending;
  const timestamps = [
    ...Object.values(state.pendingCompletions).map(completion => completion.completedAt),
    ...Object.values(state.resolvedCompletions)
  ].filter(Boolean).sort((a, b) => Date.parse(a) - Date.parse(b));
  state.pendingCompletionUpdatedAt = timestamps.at(-1) || null;
}

export function recalculateCounters(state) {
  const lessonIds = new Set([...Object.keys(state.lessons), ...Object.keys(state.baseline.lessons)]);
  Object.values(state.deviceContributions).forEach(contribution => Object.keys(contribution.lessons).forEach(id => lessonIds.add(id)));
  lessonIds.forEach(lessonId => {
    const lesson = lessonStateFrom(state, lessonId);
    const baseline = state.baseline.lessons[lessonId] || normalizeContribution();
    const totals = { ...baseline };
    Object.values(state.deviceContributions).forEach(contribution => {
      const stats = contribution.lessons[lessonId];
      if (!stats) return;
      totals.attempts += stats.attempts;
      totals.firstAttempts += stats.firstAttempts;
      totals.firstAttemptCorrect += stats.firstAttemptCorrect;
    });
    Object.assign(lesson, totals);
  });
  const dates = new Set(Object.keys(state.baseline.activityByDate));
  Object.values(state.deviceContributions).forEach(contribution => Object.keys(contribution.activityByDate).forEach(date => dates.add(date)));
  state.activityByDate = {};
  dates.forEach(date => {
    const totals = { ...(state.baseline.activityByDate[date] || { attempts: 0, mastered: 0 }) };
    Object.values(state.deviceContributions).forEach(contribution => {
      const stats = contribution.activityByDate[date];
      if (stats) {
        totals.attempts += stats.attempts;
        totals.mastered += stats.mastered;
      }
    });
    state.activityByDate[date] = totals;
  });
}

export function migrateVersionTwoState(value) {
  const state = emptyState();
  Object.entries(value.lessons || {}).forEach(([lessonId, lesson]) => {
    state.lessons[lessonId] = normalizeLessonState({
      attempts: lesson.attempts,
      firstAttempts: lesson.attempts,
      firstAttemptCorrect: lesson.correct,
      lastPracticedAt: lesson.lastPracticed,
      completedLearn: value.completedStages?.[lessonId] || []
    });
  });
  Object.entries(value.activity?.days || {}).forEach(([date, attempts]) => {
    state.activityByDate[date] = { attempts: Number(attempts) || 0, mastered: 0 };
  });
  return populateBaseline(state);
}

export function migrateLegacyState(storage) {
  const state = emptyState();
  const activity = JSON.parse(storage.getItem("german-wfragen-activity-v1") || "null");
  const lessonActivity = JSON.parse(storage.getItem("german-lesson-activity-v1") || "null");
  const progress = JSON.parse(storage.getItem("german-progressive-lesson-path-v1") || "null");
  Object.entries(lessonActivity?.lessons || {}).forEach(([lessonId, lesson]) => {
    state.lessons[lessonId] = normalizeLessonState({
      attempts: lesson.attempts,
      firstAttempts: lesson.attempts,
      firstAttemptCorrect: lesson.correct,
      lastPracticedAt: lesson.lastPracticed
    });
  });
  Object.entries(progress?.completedStages || {}).forEach(([lessonId, stages]) => {
    const lesson = state.lessons[lessonId] || normalizeLessonState();
    lesson.completedLearn = uniqueStrings(stages);
    state.lessons[lessonId] = lesson;
  });
  Object.entries(activity?.days || {}).forEach(([date, attempts]) => {
    state.activityByDate[date] = { attempts: Number(attempts) || 0, mastered: 0 };
  });
  return populateBaseline(state);
}

export function normalizeState(value) {
  if (!value || typeof value !== "object") return emptyState();
  if (Number(value.version) > STATE_VERSION) {
    throw new Error(`Learning state version ${value.version} is newer than this app supports.`);
  }
  if (value.version === 2) return migrateVersionTwoState(value);
  const state = emptyState();
  Object.entries(value.lessons || {}).forEach(([lessonId, lesson]) => {
    state.lessons[lessonId] = normalizeLessonState(lesson);
  });
  state.activeSession = value.activeSession && typeof value.activeSession === "object" ? value.activeSession : null;
  Object.entries(value.suspendedSessions || {}).forEach(([key, entry]) => {
    if (entry && typeof entry === "object" && typeof entry.updatedAt === "string") {
      state.suspendedSessions[key] = {
        session: entry.session && typeof entry.session === "object" ? entry.session : null,
        updatedAt: entry.updatedAt
      };
    }
  });
  Object.entries(value.recentVariants || {}).forEach(([sequenceId, ids]) => {
    state.recentVariants[sequenceId] = uniqueStrings(ids).slice(-RECENT_VARIANT_LIMIT);
  });
  Object.entries(value.lastPasses || {}).forEach(([sequenceId, lastPass]) => {
    if (lastPass && typeof lastPass === "object" && typeof lastPass.updatedAt === "string") {
      state.lastPasses[sequenceId] = { ids: uniqueStrings(lastPass.ids), updatedAt: lastPass.updatedAt };
    }
  });
  Object.entries(value.activityByDate || {}).forEach(([date, day]) => {
    if (day && typeof day === "object") {
      state.activityByDate[date] = { attempts: Number(day.attempts) || 0, mastered: Number(day.mastered) || 0 };
    }
  });
  Object.entries(value.pendingCompletions || {}).forEach(([id, completion]) => {
    if (completion?.lessonId) state.pendingCompletions[id] = { ...completion, id };
  });
  Object.entries(value.resolvedCompletions || {}).forEach(([id, resolvedAt]) => {
    if (typeof resolvedAt === "string") state.resolvedCompletions[id] = resolvedAt;
  });
  const legacyPending = value.pendingCompletion;
  if (legacyPending?.lessonId) {
    const id = legacyPending.id || `${legacyPending.lessonId}:${legacyPending.sequenceId}:${legacyPending.completedAt}`;
    state.pendingCompletions[id] = { ...legacyPending, id };
  } else if (legacyPending?.resolvedId && typeof legacyPending.resolvedAt === "string") {
    state.resolvedCompletions[legacyPending.resolvedId] = legacyPending.resolvedAt;
  }
  state.activeSessionUpdatedAt = typeof value.activeSessionUpdatedAt === "string"
    ? value.activeSessionUpdatedAt
    : value.activeSession?.updatedAt || null;
  reconcilePendingCompletions(state);
  if (value.baseline && typeof value.baseline === "object") {
    Object.entries(value.baseline.lessons || {}).forEach(([lessonId, stats]) => {
      state.baseline.lessons[lessonId] = normalizeContribution(stats);
    });
    Object.entries(value.baseline.activityByDate || {}).forEach(([date, stats]) => {
      state.baseline.activityByDate[date] = { attempts: Number(stats.attempts) || 0, mastered: Number(stats.mastered) || 0 };
    });
  } else {
    Object.entries(state.lessons).forEach(([lessonId, lesson]) => {
      state.baseline.lessons[lessonId] = {
        attempts: lesson.attempts,
        firstAttempts: lesson.firstAttempts,
        firstAttemptCorrect: lesson.firstAttemptCorrect
      };
    });
    Object.entries(state.activityByDate).forEach(([date, stats]) => {
      state.baseline.activityByDate[date] = { ...stats };
    });
  }
  Object.entries(value.deviceContributions || {}).forEach(([id, contribution]) => {
    if (!contribution || typeof contribution !== "object") return;
    state.deviceContributions[id] = { lessons: {}, activityByDate: {} };
    Object.entries(contribution.lessons || {}).forEach(([lessonId, stats]) => {
      state.deviceContributions[id].lessons[lessonId] = normalizeContribution(stats);
    });
    Object.entries(contribution.activityByDate || {}).forEach(([date, stats]) => {
      state.deviceContributions[id].activityByDate[date] = { attempts: Number(stats.attempts) || 0, mastered: Number(stats.mastered) || 0 };
    });
  });
  recalculateCounters(state);
  return state;
}

export function mergeState(local, disk) {
  const merged = normalizeState(local);
  Object.entries(disk.lessons || {}).forEach(([lessonId, diskLessonValue]) => {
    const localLesson = lessonStateFrom(merged, lessonId);
    const diskLesson = normalizeLessonState(diskLessonValue);
    localLesson.completedLearn = [...new Set([...localLesson.completedLearn, ...diskLesson.completedLearn])];
    localLesson.masteredPractice = [...new Set([...localLesson.masteredPractice, ...diskLesson.masteredPractice])];
    for (const field of ["learnedTargets", "masteredTargets"]) {
      Object.entries(diskLesson[field]).forEach(([sequenceId, targets]) => {
        localLesson[field][sequenceId] = [...new Set([...(localLesson[field][sequenceId] || []), ...targets])];
      });
    }
    if (diskLesson.lastPracticedAt && (!localLesson.lastPracticedAt || Date.parse(diskLesson.lastPracticedAt) > Date.parse(localLesson.lastPracticedAt))) {
      localLesson.lastPracticedAt = diskLesson.lastPracticedAt;
      localLesson.dueAt = diskLesson.dueAt;
    }
  });
  Object.entries(disk.baseline?.lessons || {}).forEach(([lessonId, stats]) => {
    const current = merged.baseline.lessons[lessonId] || normalizeContribution();
    const incoming = normalizeContribution(stats);
    merged.baseline.lessons[lessonId] = {
      attempts: Math.max(current.attempts, incoming.attempts),
      firstAttempts: Math.max(current.firstAttempts, incoming.firstAttempts),
      firstAttemptCorrect: Math.max(current.firstAttemptCorrect, incoming.firstAttemptCorrect)
    };
  });
  Object.entries(disk.baseline?.activityByDate || {}).forEach(([date, stats]) => {
    const current = merged.baseline.activityByDate[date] || { attempts: 0, mastered: 0 };
    merged.baseline.activityByDate[date] = {
      attempts: Math.max(current.attempts, Number(stats.attempts) || 0),
      mastered: Math.max(current.mastered, Number(stats.mastered) || 0)
    };
  });
  Object.entries(disk.deviceContributions || {}).forEach(([id, contribution]) => {
    if (!merged.deviceContributions[id]) merged.deviceContributions[id] = { lessons: {}, activityByDate: {} };
    Object.entries(contribution.lessons || {}).forEach(([lessonId, stats]) => {
      const current = merged.deviceContributions[id].lessons[lessonId] || normalizeContribution();
      const incoming = normalizeContribution(stats);
      merged.deviceContributions[id].lessons[lessonId] = {
        attempts: Math.max(current.attempts, incoming.attempts),
        firstAttempts: Math.max(current.firstAttempts, incoming.firstAttempts),
        firstAttemptCorrect: Math.max(current.firstAttemptCorrect, incoming.firstAttemptCorrect)
      };
    });
    Object.entries(contribution.activityByDate || {}).forEach(([date, stats]) => {
      const current = merged.deviceContributions[id].activityByDate[date] || { attempts: 0, mastered: 0 };
      merged.deviceContributions[id].activityByDate[date] = {
        attempts: Math.max(current.attempts, Number(stats.attempts) || 0),
        mastered: Math.max(current.mastered, Number(stats.mastered) || 0)
      };
    });
  });
  Object.entries(disk.recentVariants || {}).forEach(([sequenceId, ids]) => {
    merged.recentVariants[sequenceId] = [...new Set([...(ids || []), ...(merged.recentVariants[sequenceId] || [])])].slice(-RECENT_VARIANT_LIMIT);
  });
  Object.entries(disk.lastPasses || {}).forEach(([sequenceId, lastPass]) => {
    const current = merged.lastPasses[sequenceId];
    if (!current || Date.parse(lastPass.updatedAt) > Date.parse(current.updatedAt)) merged.lastPasses[sequenceId] = lastPass;
  });
  const localUpdated = Date.parse(merged.activeSessionUpdatedAt || "") || 0;
  const diskUpdated = Date.parse(disk.activeSessionUpdatedAt || "") || 0;
  if (diskUpdated > localUpdated) {
    merged.activeSession = disk.activeSession;
    merged.activeSessionUpdatedAt = disk.activeSessionUpdatedAt;
  }
  Object.entries(disk.suspendedSessions || {}).forEach(([key, entry]) => {
    const current = merged.suspendedSessions[key];
    if (!current || Date.parse(entry.updatedAt) > Date.parse(current.updatedAt)) merged.suspendedSessions[key] = entry;
  });
  const activeKey = merged.activeSession && sessionKey(merged.activeSession.lessonId, merged.activeSession.sequenceId);
  if (activeKey && merged.suspendedSessions[activeKey]?.session) {
    merged.suspendedSessions[activeKey] = { session: null, updatedAt: merged.activeSessionUpdatedAt || new Date().toISOString() };
  }
  Object.entries(disk.pendingCompletions || {}).forEach(([id, completion]) => {
    const current = merged.pendingCompletions[id];
    if (!current || Date.parse(completion.completedAt || "") > Date.parse(current.completedAt || "")) {
      merged.pendingCompletions[id] = completion;
    }
  });
  Object.entries(disk.resolvedCompletions || {}).forEach(([id, resolvedAt]) => {
    const current = merged.resolvedCompletions[id];
    if (!current || Date.parse(resolvedAt) > Date.parse(current)) merged.resolvedCompletions[id] = resolvedAt;
  });
  reconcilePendingCompletions(merged);
  recalculateCounters(merged);
  return merged;
}

export function loadLocalState(storage, logger = console) {
  try {
    const raw = [STATE_STORAGE_KEY, ...PREVIOUS_STATE_STORAGE_KEYS].map(key => storage.getItem(key)).find(Boolean);
    const saved = JSON.parse(raw || "null");
    if (Number(saved?.version) > STATE_VERSION) {
      return {
        state: emptyState(),
        compatibilityError: `Збережений на пристрої прогрес має версію ${saved.version}, яку цей застосунок не може безпечно змінити. Оновіть застосунок перед навчанням.`
      };
    }
    return {
      state: Number(saved?.version) >= 2 ? normalizeState(saved) : migrateLegacyState(storage),
      compatibilityError: ""
    };
  } catch (error) {
    logger.error("Could not restore local learning state.", error);
    return { state: emptyState(), compatibilityError: "" };
  }
}

export function getOrCreateDeviceId(storage, cryptoApi = globalThis.crypto) {
  const saved = storage.getItem(DEVICE_STORAGE_KEY);
  if (saved) return saved;
  const id = cryptoApi?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  storage.setItem(DEVICE_STORAGE_KEY, id);
  return id;
}

export function getOrCreateWriterId(sessionStore, deviceId, cryptoApi = globalThis.crypto) {
  const saved = sessionStore.getItem(WRITER_STORAGE_KEY);
  if (saved) return saved;
  const id = `${deviceId}:${cryptoApi?.randomUUID?.() || Math.random().toString(36).slice(2)}`;
  sessionStore.setItem(WRITER_STORAGE_KEY, id);
  return id;
}
