export const STATE_VERSION = 5;
export const PASS_SIZE = 7;
export const RECENT_VARIANT_LIMIT = 1000;
export const RESOLVED_COMPLETION_LIMIT = 200;
export const SUSPENDED_TOMBSTONE_LIMIT = 64;
export const STATE_STORAGE_KEY = "german-learning-state-v5";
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

export function parseTimestamp(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const ms = Date.parse(/(?:[zZ]|[+-]\d{2}:?\d{2})$/.test(value) ? value : `${value}Z`);
  return Number.isNaN(ms) ? null : ms;
}

function compareText(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function compareTimestamps(a, b) {
  const aMs = parseTimestamp(a);
  const bMs = parseTimestamp(b);
  if ((aMs === null) !== (bMs === null)) return aMs === null ? -1 : 1;
  if (aMs !== bMs) return aMs - bMs;
  return compareText(String(a ?? ""), String(b ?? ""));
}

export function isNewerTimestamp(candidate, current) {
  const candidateMs = parseTimestamp(candidate);
  if (candidateMs === null) return false;
  const currentMs = parseTimestamp(current);
  return currentMs === null || candidateMs > currentMs;
}

function newestKeys(entries, limit) {
  return new Set(entries
    .sort(([aKey, aTime], [bKey, bTime]) => compareTimestamps(bTime, aTime) || compareText(bKey, aKey))
    .slice(0, limit)
    .map(([key]) => key));
}

export function pruneHistory(state) {
  const resolved = Object.entries(state.resolvedCompletions);
  if (resolved.length > RESOLVED_COMPLETION_LIMIT) {
    const keep = newestKeys(resolved, RESOLVED_COMPLETION_LIMIT);
    Object.keys(state.resolvedCompletions).forEach(id => {
      if (!keep.has(id)) delete state.resolvedCompletions[id];
    });
  }
  const tombstones = Object.entries(state.suspendedSessions)
    .filter(([, entry]) => entry.session === null)
    .map(([key, entry]) => [key, entry.updatedAt]);
  if (tombstones.length > SUSPENDED_TOMBSTONE_LIMIT) {
    const keep = newestKeys(tombstones, SUSPENDED_TOMBSTONE_LIMIT);
    tombstones.forEach(([key]) => {
      if (!keep.has(key)) delete state.suspendedSessions[key];
    });
  }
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

export function reconcilePendingCompletions(state) {
  Object.keys(state.pendingCompletions).forEach(id => {
    if (id in state.resolvedCompletions) delete state.pendingCompletions[id];
  });
  state.pendingCompletion = Object.values(state.pendingCompletions)
    .sort((a, b) => compareTimestamps(b.completedAt, a.completedAt) || compareText(b.id, a.id))[0] || null;
  const timestamps = [
    ...Object.values(state.pendingCompletions).map(completion => completion.completedAt),
    ...Object.values(state.resolvedCompletions)
  ].filter(Boolean).sort(compareTimestamps);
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

export function normalizeState(value) {
  if (!value || typeof value !== "object" || value.version !== STATE_VERSION) {
    throw new Error(`Learning state version ${value?.version} is not supported.`);
  }
  const state = emptyState();
  Object.entries(value.lessons || {}).forEach(([lessonId, lesson]) => {
    state.lessons[lessonId] = normalizeLessonState(lesson);
  });
  state.activeSession = value.activeSession && typeof value.activeSession === "object" ? value.activeSession : null;
  Object.entries(value.suspendedSessions || {}).forEach(([key, entry]) => {
    if (entry && typeof entry === "object" && typeof entry.updatedAt === "string" && entry.updatedAt) {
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
  state.activeSessionUpdatedAt = typeof value.activeSessionUpdatedAt === "string"
    ? value.activeSessionUpdatedAt
    : value.activeSession?.updatedAt || null;
  reconcilePendingCompletions(state);
  pruneHistory(state);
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
    if (isNewerTimestamp(diskLesson.lastPracticedAt, localLesson.lastPracticedAt)) {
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
    if (!current || isNewerTimestamp(lastPass.updatedAt, current.updatedAt)) merged.lastPasses[sequenceId] = lastPass;
  });
  if (isNewerTimestamp(disk.activeSessionUpdatedAt, merged.activeSessionUpdatedAt)) {
    merged.activeSession = disk.activeSession;
    merged.activeSessionUpdatedAt = disk.activeSessionUpdatedAt;
  }
  Object.entries(disk.suspendedSessions || {}).forEach(([key, entry]) => {
    const current = merged.suspendedSessions[key];
    if (!current || isNewerTimestamp(entry.updatedAt, current.updatedAt)) merged.suspendedSessions[key] = entry;
  });
  const activeKey = merged.activeSession && sessionKey(merged.activeSession.lessonId, merged.activeSession.sequenceId);
  if (activeKey && merged.suspendedSessions[activeKey]?.session) {
    merged.suspendedSessions[activeKey] = { session: null, updatedAt: merged.activeSessionUpdatedAt || new Date().toISOString() };
  }
  Object.entries(disk.pendingCompletions || {}).forEach(([id, completion]) => {
    const current = merged.pendingCompletions[id];
    if (!current || isNewerTimestamp(completion.completedAt, current.completedAt)) {
      merged.pendingCompletions[id] = completion;
    }
  });
  Object.entries(disk.resolvedCompletions || {}).forEach(([id, resolvedAt]) => {
    const current = merged.resolvedCompletions[id];
    if (!current || isNewerTimestamp(resolvedAt, current)) merged.resolvedCompletions[id] = resolvedAt;
  });
  reconcilePendingCompletions(merged);
  pruneHistory(merged);
  recalculateCounters(merged);
  return merged;
}

export function loadLocalState(storage, logger = console) {
  try {
    const saved = JSON.parse(storage.getItem(STATE_STORAGE_KEY) || "null");
    if (saved === null) return { state: emptyState(), compatibilityError: "" };
    if (saved?.version !== STATE_VERSION) {
      return {
        state: emptyState(),
        compatibilityError: `Збережений на пристрої прогрес має непідтримувану версію ${saved?.version ?? "невідома"}. Цей застосунок працює лише з версією ${STATE_VERSION}, тому прогрес доступний тільки для перегляду й не буде змінений.`
      };
    }
    return { state: normalizeState(saved), compatibilityError: "" };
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
