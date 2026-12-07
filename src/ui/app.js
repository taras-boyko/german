import {
  categoryLabel,
  categoryLabels,
  counted,
  exerciseLabels,
  genderLabels,
  lessonClassGlyphs,
  lessonClasses,
  pluralForm
} from "../catalog.js";
import {
  actionLabel,
  activitySummary,
  backfillLegacyTargets,
  canResume,
  completedStageWithNewTargets,
  contextVariant,
  courseCoverage,
  coverageMasteryNote,
  coveragePercent,
  coverageRemainingNote,
  coverageText,
  lessonAccuracy,
  lessonChapters,
  lessonCoverage,
  lessonHasOpenAttempt,
  lessonStatus,
  newTargetsInCompletedStages,
  recommendedLesson,
  recommendedStageIndex,
  relativePracticeTime,
  reviewStage,
  samplePass,
  sessionHasProgress,
  stageCoverage,
  stageIsComplete,
  suspendedEntry,
  validateDefinitions,
  variantsForStage
} from "../curriculum.js";
import {
  answerMatches,
  feedbackExample,
  feedbackExplanation,
  feedbackOutcome,
  inputCopy,
  normalizeAnswer,
  practiceSupport,
  standaloneOccurrence,
  translationKey
} from "../evaluation.js";
import { createSessionController } from "../session.js";
import {
  HISTORY_ENDPOINT,
  STATE_STORAGE_KEY,
  STATE_VERSION,
  getOrCreateDeviceId,
  getOrCreateWriterId,
  lessonStateFrom,
  loadLocalState,
  mergeState,
  normalizeState
} from "../state.js";
import {
  grammarTable,
  renderCardVisuals,
  renderCorrection,
  renderExample,
  renderPracticePrompt,
  renderStudyHeadword,
  ruleVisual,
  ruleVisualKinds,
  ruleVisualTexts,
  sceneArt,
  slashRuns
} from "./visuals.js";

export function createApp({
  definitions: rawDefinitions,
  document: doc = globalThis.document,
  window: win = globalThis.window,
  Element: ElementCtor = globalThis.Element,
  localStorage: localStore = globalThis.localStorage,
  sessionStorage: sessionStore = globalThis.sessionStorage,
  fetch: fetchFn = globalThis.fetch,
  crypto: cryptoApi = globalThis.crypto,
  requestAnimationFrame: raf = globalThis.requestAnimationFrame,
  matchMedia: matchMediaFn = globalThis.matchMedia,
  console: logger = globalThis.console,
  bindListeners = true,
  autoStart = true
}) {
  const $ = id => doc.getElementById(id);
  const definitions = validateDefinitions(rawDefinitions);
  const lessonCatalog = Object.fromEntries(Object.entries(definitions).map(([id, def]) => [id, def.catalog]));
  const loaded = loadLocalState(localStore, logger);
  let compatibilityError = loaded.compatibilityError;
  let learningState = loaded.state;
  let syncTimer = 0;
  let syncFailureCount = 0;
  let syncReady = false;
  let completionPrimaryAction = () => {};
  let completionSecondaryAction = () => {};

  const deviceId = getOrCreateDeviceId(localStore, cryptoApi);
  const writerId = getOrCreateWriterId(sessionStore, deviceId, cryptoApi);

  const session = createSessionController({
    definitions,
    getState: () => learningState,
    writerId,
    onStateChange: () => saveState(),
    cryptoApi
  });

  function showPersistenceError(message) {
    $("sync-status").textContent = message;
    $("sync-status").hidden = false;
  }

  function scheduleSync() {
    if (!syncReady) return;
    win.clearTimeout?.(syncTimer);
    syncTimer = win.setTimeout?.(persistState, 350) || 0;
  }

  function saveState(sync = true) {
    if (compatibilityError) {
      showPersistenceError(compatibilityError);
      return;
    }
    learningState.version = STATE_VERSION;
    localStore.setItem(STATE_STORAGE_KEY, JSON.stringify(learningState));
    if (sync) scheduleSync();
  }

  async function persistState() {
    try {
      const response = await fetchFn(HISTORY_ENDPOINT, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(learningState)
      });
      if (response.status === 409) {
        compatibilityError = `Прогрес на диску має непідтримувану версію. Цей застосунок працює лише з версією ${STATE_VERSION}, тому сервер дозволяє тільки перегляд; дані на диску не змінено.`;
        showPersistenceError(compatibilityError);
        win.clearTimeout?.(syncTimer);
        syncTimer = 0;
        return;
      }
      if (!response.ok) throw new Error(`History save failed with ${response.status}.`);
      syncFailureCount = 0;
      $("sync-status").hidden = true;
      $("sync-status").textContent = "";
    } catch (error) {
      syncFailureCount += 1;
      logger.error("Could not save learning state to disk.", error);
      if (syncFailureCount >= 2) {
        showPersistenceError("Прогрес збережено на цьому пристрої. Синхронізація з диском тимчасово недоступна; застосунок повторить спробу автоматично.");
      }
      if (!compatibilityError) {
        win.clearTimeout?.(syncTimer);
        syncTimer = win.setTimeout?.(persistState, Math.min(1000 * 2 ** syncFailureCount, 30000)) || 0;
      }
    }
  }

  async function restoreState() {
    try {
      const response = await fetchFn(HISTORY_ENDPOINT);
      if (!response.ok) throw new Error(`History request failed with ${response.status}.`);
      const payload = await response.json();
      if (payload?.version !== STATE_VERSION) {
        compatibilityError = `Прогрес на диску має непідтримувану версію ${payload?.version ?? "невідома"}. Цей застосунок працює лише з версією ${STATE_VERSION}, тому прогрес доступний тільки для перегляду й не буде змінений.`;
        showPersistenceError(compatibilityError);
        return;
      }
      const diskState = normalizeState(payload);
      learningState = mergeState(learningState, diskState);
      backfillLegacyTargets(definitions, learningState);
      saveState(false);
      reconcileRuntimeState();
      renderAll();
    } catch (error) {
      logger.error("Could not restore learning state from disk.", error);
    } finally {
      syncReady = true;
      if (!compatibilityError) scheduleSync();
    }
  }

  function reconcileRuntimeState() {
    if (learningState.activeSession) {
      session.resumeInitialSession();
    } else {
      session.clearActiveDeck();
    }
    if (learningState.pendingCompletion) {
      restorePendingCompletion();
    } else {
      $("celebration").hidden = true;
      $("confetti").replaceChildren();
      session.celebrating = false;
      if (!$("practice-view").classList.contains("hidden")) selectDeck(session.activeDeckId);
    }
  }

  function selectStage(stageIndex, forceNew = false, focusTarget = "flashcard") {
    session.selectStage(stageIndex, forceNew);
    render(focusTarget);
  }

  function selectDeck(lessonId, stageId = "", forceNew = false) {
    session.selectDeck(lessonId, stageId, forceNew);
    $("deck-guide-disclosure").open = false;
    render("flashcard");
  }

  function updatePageTitle(view) {
    $("page-title").textContent = view === "practice"
      ? `${session.activeStage().mode === "input" ? "Практика" : "Вивчення"}: ${session.activeDefinition().title}`
      : view === "library" ? "Бібліотека уроків" : "Ваш прогрес";
    doc.title = `DeutschDrill · ${$("page-title").textContent}`;
  }

  function stepButton(chapter, { stage, stageIndex }) {
    const button = doc.createElement("button");
    const done = stageIsComplete(learningState, session.activeDeckId, stage);
    const current = stageIndex === session.activeStageIndex;
    const paused = !current && Boolean(suspendedEntry(learningState, session.activeDeckId, stage.id));
    const hasNewTargets = stage.mode === "input" && newTargetsInCompletedStages(definitions, learningState, session.activeDeckId).has(stage.id);
    const stepIndex = chapter.steps.findIndex(step => step.stageIndex === stageIndex);
    const phase = stage.phase || (stage.mode === "input" ? "Практика" : "Вивчення");
    button.type = "button";
    button.className = `phase${current ? " current" : ""}${done ? " done" : ""}${paused ? " paused" : ""}`;
    button.textContent = phase;
    button.setAttribute("aria-current", current ? "step" : "false");
    button.setAttribute(
      "aria-label",
      `Етап ${stepIndex + 1} з ${chapter.steps.length}: ${phase} · ${chapter.name} · ${stage.title}${current ? " (поточний етап)" : ""}${done ? " (завершено)" : ""}${hasNewTargets ? " (є нові цілі для практики)" : ""}${paused ? " (незавершений підхід збережено)" : ""}`
    );
    if (paused) button.title = "Незавершений підхід збережено";
    else if (hasNewTargets) button.title = "Є нові цілі для практики";
    button.addEventListener("click", () => {
      if (!current) selectStage(stageIndex);
    });
    return button;
  }

  function renderLessonPath() {
    const stages = session.activeDefinition().stages;
    const chapters = lessonChapters(stages);
    const current = session.activeStage();
    const doneCount = stages.filter(stage => stageIsComplete(learningState, session.activeDeckId, stage)).length;
    const activeChapterIndex = chapters.findIndex(chapter => chapter.steps.some(step => step.stageIndex === session.activeStageIndex));
    $("lesson-chapter-label").textContent = current.chapter || current.title;
    const chapter = chapters[activeChapterIndex];
    const currentStepIndex = chapter.steps.findIndex(step => step.stageIndex === session.activeStageIndex);
    const phase = current.phase || (current.mode === "input" ? "Практика" : "Вивчення");
    $("lesson-phase-label").textContent = `${phase} · етап ${currentStepIndex + 1} з ${chapter.steps.length}`;
    $("lesson-chapter-count").textContent = `Розділ ${activeChapterIndex + 1} з ${chapters.length}`;
    $("stage-objective").textContent = current.objective;
    const coverage = lessonCoverage(definitions, learningState, session.activeDeckId);
    $("lesson-step-count").textContent = `План уроку · завершено ${doneCount} з ${counted(stages.length, "етапу", "етапів", "етапів")} · охоплено ${coverageText(coverage)}${coverageRemainingNote(coverage)}${coverageMasteryNote(definitions, learningState, session.activeDeckId)}`;
    $("lesson-outline-count").textContent = counted(chapters.length, "розділ", "розділи", "розділів");
    $("lesson-steps").replaceChildren(...chapters.map((itemChapter, chapterIndex) => {
      const item = doc.createElement("li");
      const isComplete = itemChapter.steps.every(step => stageIsComplete(learningState, session.activeDeckId, step.stage));
      item.className = `journey-chapter${chapterIndex === activeChapterIndex ? " active" : ""}${isComplete ? " complete" : ""}`;
      item.style.setProperty("--steps", String(itemChapter.steps.length));
      const head = doc.createElement("div");
      head.className = "chapter-head";
      const marker = doc.createElement("span");
      marker.className = "chapter-marker";
      marker.textContent = isComplete ? "✓" : String(chapterIndex + 1);
      const name = doc.createElement("span");
      name.className = "chapter-name";
      name.textContent = itemChapter.name;
      head.append(marker, name);
      const phases = doc.createElement("div");
      phases.className = "chapter-phases";
      phases.append(...itemChapter.steps.map(step => stepButton(itemChapter, step)));
      item.append(head, phases);
      return item;
    }));
  }

  function renderDeckGuide(card) {
    const guide = session.activeDefinition().guide;
    $("deck-guide").hidden = !guide;
    $("guide-toggle").hidden = !guide;
    if (!guide) return;
    $("deck-guide-title").textContent = guide.title;
    const concealsAnswer = !session.answerVisualsShown();
    let examplesHidden = false;
    const safeGuideText = text => {
      if (concealsAnswer && card.response.accepted.some(answer => standaloneOccurrence(text, answer.replace(/[?!.,]+$/, "")))) {
        examplesHidden = true;
        return "";
      }
      return text;
    };
    const safeGuideTable = table => {
      const cellText = cell => (typeof cell === "string" ? cell : `${cell.stem}${cell.ending}`);
      const texts = [
        ...table.columns.map(column => column.label),
        table.note || "",
        ...table.rows.flatMap(row => [
          row.label,
          row.title || "",
          ...row.cells.flatMap((cell, columnIndex) => {
            const text = cellText(cell);
            return [text, `${table.columns[columnIndex].label} ${text}`, `${row.label} ${text}`];
          })
        ])
      ];
      return texts.every(text => safeGuideText(text) === text) ? table : null;
    };
    const safeGuideVisual = visual => (visual && ruleVisualTexts(visual).every(text => safeGuideText(text) === text) ? visual : null);
    const rules = guide.rules.map(rule => {
      if (typeof rule === "string") return safeGuideText(rule) || null;
      if (!rule.title) {
        const detail = safeGuideText(rule.detail);
        return detail ? { detail, visual: safeGuideVisual(rule.visual) } : null;
      }
      const title = safeGuideText(rule.title);
      if (!title) return null;
      return {
        ...rule,
        title,
        detail: safeGuideText(rule.detail),
        formula: rule.formula ? safeGuideText(rule.formula) : "",
        visual: safeGuideVisual(rule.visual),
        table: rule.table && safeGuideTable(rule.table)
      };
    }).filter(Boolean);
    const intro = safeGuideText(guide.intro);
    $("deck-guide-intro").textContent = intro;
    $("deck-guide-intro").hidden = !intro;
    $("guide-answer-note").hidden = !examplesHidden;
    $("deck-guide-count").textContent = counted(rules.length, "правило", "правила", "правил");
    $("deck-guide-toggle-label").textContent = "Правила";
    $("deck-guide-rules").replaceChildren(...rules.map((rule, ruleIndex) => {
      const item = doc.createElement("li");
      const number = doc.createElement("span");
      const text = doc.createElement("span");
      number.className = "guide-rule-number";
      number.textContent = String(ruleIndex + 1).padStart(2, "0");
      text.className = "guide-rule-text";
      if (typeof rule === "string") {
        text.textContent = rule;
      } else if (!rule.title) {
        text.textContent = rule.detail;
        if (rule.visual) text.append(ruleVisual(doc, rule.visual));
      } else {
        const title = doc.createElement("strong");
        const detail = doc.createElement("span");
        title.className = "guide-rule-title";
        title.textContent = rule.title;
        detail.className = "guide-rule-detail";
        detail.textContent = rule.detail;
        text.append(title, detail);
        if (rule.formula) {
          const formula = doc.createElement("span");
          formula.className = "guide-rule-formula";
          formula.textContent = rule.formula;
          text.append(formula);
        }
        if (rule.visual) text.append(ruleVisual(doc, rule.visual));
        if (rule.table) {
          text.append(grammarTable(doc, rule.table, "guide-table"));
          if (rule.table.note) {
            const note = doc.createElement("span");
            note.className = "guide-table-note";
            note.textContent = rule.table.note;
            text.append(note);
          }
        }
      }
      item.append(number, text);
      return item;
    }));
  }

  function render(focusTarget = "") {
    const card = session.card;
    const definition = session.activeDefinition();
    const stage = session.activeStage();
    const activeSession = learningState.activeSession;
    if (!card) return;
    const isPractice = session.isPractice();
    const verified = session.isVerified();
    const answerRevealed = session.isRevealed();
    const revealed = verified || answerRevealed;
    const answerVisualsShown = session.answerVisualsShown();
    const expected = card.response.accepted[0];
    const [inputLabel, inputPlaceholder] = inputCopy(card);
    const example = feedbackExample(card);
    const feedbackVisible = isPractice && revealed;
    const exampleTranslation = feedbackVisible ? example.translation : (card.type === "recall-reverse" ? "" : (card.exampleTranslation || card.translation));
    const meaningTranslation = isPractice ? card.translation : (card.studyTranslation || card.translation);
    const repeatsAnswer = card.type === "recall-reverse" && translationKey(meaningTranslation) === translationKey(expected);
    const separateMeaning = Boolean(translationKey(meaningTranslation)) && translationKey(meaningTranslation) !== translationKey(exampleTranslation) && !repeatsAnswer;
    const support = isPractice ? practiceSupport(card) : { label: "", text: "" };
    if (!feedbackVisible) {
      $("verification-feedback").textContent = "";
      $("verification-feedback").className = "verification-feedback";
    }
    renderLessonPath();
    renderDeckGuide(card);
    renderCardVisuals(doc, card, { isPractice, answerVisualsShown });
    if (isPractice) renderPracticePrompt(doc, card);
    else renderStudyHeadword(doc, card, { isPractice });
    $("translation").textContent = isPractice ? (revealed ? "Ваша відповідь німецькою" : inputLabel) : meaningTranslation;
    $("translation").hidden = isPractice || !separateMeaning;
    $("prompt-support").dataset.label = support.label;
    $("prompt-support").textContent = support.text;
    $("prompt-support").hidden = !support.text;
    $("original-question-text").textContent = card.promptText;
    $("original-question").hidden = true;
    const category = isPractice && !revealed ? (stage.categoryBeforeCheck || card.category) : card.category;
    $("category-label").textContent = `${categoryLabel(category)} · ${exerciseLabels[card.type]}`;
    $("w-badge").textContent = card.cue || "";
    $("w-badge").hidden = !card.cue || (card.cueAfterCheck && !answerVisualsShown);
    $("feedback-outcome").hidden = !feedbackVisible;
    $("feedback-outcome").className = `feedback-outcome ${verified ? "correct" : "incorrect"}`;
    if (feedbackVisible) {
      const outcome = feedbackOutcome(card, verified);
      $("feedback-title").textContent = outcome.title;
      $("feedback-detail").textContent = outcome.detail;
      $("feedback-detail").hidden = !outcome.detail;
    }
    $("example-label").textContent = isPractice && revealed ? example.label : "Приклад речення";
    $("answer-translation").textContent = feedbackVisible && separateMeaning ? `Значення українською: ${meaningTranslation}` : "";
    $("answer-translation").hidden = !feedbackVisible || !separateMeaning;
    renderExample(doc, isPractice && revealed ? example.text : (card.example || card.word), card);
    $("example-translation").textContent = exampleTranslation;
    $("example-translation").hidden = !translationKey(exampleTranslation);
    $("feedback-context").open = !isPractice || answerRevealed || $("feedback-context").open;
    $("practice-portion").hidden = false;
    $("new-practice-portion").innerHTML = 'Новий підхід <span aria-hidden="true">↻</span>';
    const coverage = stageCoverage(learningState, session.activeDeckId, stage);
    $("practice-portion-note").textContent = `${counted(session.deck.length, "картка", "картки", "карток")} у підході · ${isPractice ? "засвоєно" : "переглянуто"} ${coverage.covered} з ${coverage.total}`;
    $("session-progress-label").textContent = `Картка ${session.index + 1} з ${session.deck.length}`;
    const passProgress = Math.min(session.index + (revealed || !isPractice ? 1 : 0), session.deck.length);
    $("session-progress").style.width = `${passProgress / session.deck.length * 100}%`;
    $("session-progress").parentElement.setAttribute("aria-valuemax", String(session.deck.length));
    $("session-progress").parentElement.setAttribute("aria-valuenow", String(passProgress));
    $("deck-label").textContent = definition.label;
    $("deck-label-de").textContent = definition.catalog.germanTitle || "";
    $("deck-label-de").title = definition.catalog.germanTitle || "";
    $("deck-label-de").hidden = !definition.catalog.germanTitle;
    doc.querySelector(".nav-count").textContent = String(session.deck.length);
    $("verification-label").textContent = inputLabel;
    $("verification-label").hidden = answerRevealed;
    $("verification-input").placeholder = inputPlaceholder;
    $("verification-input").lang = card.type === "recall-reverse" ? "uk" : "de";
    $("verification-input").hidden = answerRevealed;
    $("verification-input").readOnly = revealed;
    $("flashcard").classList.toggle("flipped", !isPractice || revealed);
    $("flashcard").classList.toggle("retry-card", Boolean(card.retry));
    $("flashcard").classList.toggle("long-prompt", isPractice && card.promptText.length > 42);
    $("flashcard").classList.toggle("practice-card", isPractice);
    $("answer").style.display = isPractice && revealed ? "block" : isPractice ? "none" : "";
    $("verification-panel").classList.toggle("visible", isPractice);
    $("study-actions").classList.toggle("hidden", isPractice);
    $("previous-button").disabled = session.index === 0;
    $("continue-button").innerHTML = 'Наступна картка <span>→</span>';
    $("flip-hint").hidden = true;
    $("lesson-keyboard-hint").textContent = isPractice ? "Enter — перевірити · ще раз Enter — далі" : "← Попередня · → або пробіл — далі";
    $("check-button").textContent = revealed ? "Наступна картка" : "Перевірити";
    $("correction-display").hidden = !answerRevealed;
    $("verification-input").value = activeSession?.cardInputs?.[String(session.index)] || (revealed ? expected : "");
    $("check-button").disabled = !revealed && !normalizeAnswer($("verification-input").value);
    if (answerRevealed) renderCorrection(doc, $("verification-input").value, expected, card.response);
    else $("correction-text").replaceChildren();
    $("verification-feedback").hidden = feedbackVisible;
    updatePageTitle("practice");
    if (focusTarget) {
      raf(() => {
        const element = $(focusTarget);
        const target = element && !element.hidden ? element : isPractice ? $("verification-input") : $("flashcard");
        target.focus();
        if (target === $("verification-input") && !revealed) target.select();
      });
    }
  }

  function renderConfetti(enabled) {
    const confetti = $("confetti");
    confetti.replaceChildren();
    if (!enabled || matchMediaFn("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#6c5ce7", "#f39b63", "#54bf9b", "#6ba9ed", "#f27d9b"];
    for (let pieceIndex = 0; pieceIndex < 24; pieceIndex += 1) {
      const piece = doc.createElement("i");
      piece.className = "confetti-piece";
      piece.style.setProperty("--left", `${Math.random() * 100}%`);
      piece.style.setProperty("--delay", `${Math.random() * 0.35}s`);
      piece.style.setProperty("--duration", `${1.6 + Math.random() * 0.8}s`);
      piece.style.setProperty("--color", colors[pieceIndex % colors.length]);
      piece.style.setProperty("--rotation", `${Math.random() * 360}deg`);
      confetti.appendChild(piece);
    }
  }

  function showCompletion(stage, completedSession, newMastery) {
    session.celebrating = true;
    const coverage = stageCoverage(learningState, session.activeDeckId, stage);
    const stageComplete = stageIsComplete(learningState, session.activeDeckId, stage);
    $("celebration-title").textContent = stageComplete ? (stage.mode === "input" ? "Етап засвоєно!" : "Вивчення етапу завершено!") : "Підхід завершено";
    $("celebration-message").textContent = stageComplete
      ? `Етап «${stage.title}» завершено.`
      : `Ви опрацювали ${counted(completedSession.passTargetIds.length, "навчальну ціль", "навчальні цілі", "навчальних цілей")}. Залишилося ${counted(coverage.total - coverage.covered, "ціль", "цілі", "цілей")}.`;
    $("completion-stats").textContent = stage.mode === "input"
      ? `Точність перших відповідей: ${completedSession.firstAttemptTotal ? Math.round(completedSession.firstAttemptCorrect / completedSession.firstAttemptTotal * 100) : 0}% · засвоєно ${coverage.covered} з ${coverage.total} · урок: охоплено ${coverageText(lessonCoverage(definitions, learningState, session.activeDeckId))}${coverageMasteryNote(definitions, learningState, session.activeDeckId)}`
      : `Переглянуто ${coverage.covered} з ${coverage.total}`;
    const nextIndex = session.activeStageIndex + 1;
    const nextStage = session.activeDefinition().stages[nextIndex];
    if (!stageComplete) {
      $("completion-primary").textContent = "Продовжити розділ";
      completionPrimaryAction = () => selectStage(session.activeStageIndex, true);
    } else if (nextStage) {
      $("completion-primary").textContent = nextStage.mode === "input" ? "Перейти до практики" : "Наступний розділ";
      completionPrimaryAction = () => selectStage(nextIndex);
    } else {
      $("completion-primary").textContent = "До бібліотеки уроків";
      completionPrimaryAction = () => showView("library");
    }
    $("completion-secondary").textContent = "Повторити з новими прикладами";
    completionSecondaryAction = () => selectStage(session.activeStageIndex, true);
    $("celebration").hidden = false;
    renderConfetti(newMastery);
    raf(() => $("completion-primary").focus());
  }

  function closeCompletion() {
    $("celebration").hidden = true;
    $("confetti").replaceChildren();
    session.resolveDisplayedCompletion();
  }

  function startNewPass() {
    closeCompletion();
    selectStage(session.activeStageIndex, true, session.isPractice() ? "verification-input" : "flashcard");
  }

  function checkAnswer() {
    const result = session.submitAnswer($("verification-input").value);
    if (result.action === "advance") {
      next();
      return;
    }
    if (result.action === "empty") {
      $("verification-feedback").textContent = "Спочатку напишіть відповідь.";
      $("verification-feedback").className = "verification-feedback incorrect";
      $("verification-input").focus();
      return;
    }
    if (result.action === "correct") {
      $("verification-feedback").textContent = result.card.retry ? "Правильно — помилку виправлено, відповідь засвоєно." : "Правильно.";
      $("verification-feedback").className = "verification-feedback correct";
    } else {
      $("verification-feedback").textContent = "Не зовсім. Перегляньте виправлення; завдання незабаром повернеться.";
      $("verification-feedback").className = "verification-feedback incorrect";
    }
    render("verification-input");
    updateStats();
  }

  function next() {
    const result = session.advanceCard();
    if (result.action === "blocked") return;
    if (result.action === "moved" || result.action === "retry" || result.action === "restarted") {
      $("verification-feedback").textContent = "";
      $("verification-feedback").className = "verification-feedback";
      render(session.isPractice() ? "verification-input" : "continue-button");
      return;
    }
    if (result.action === "completed") {
      updateStats();
      showCompletion(result.stage, result.session, result.newMastery);
    }
  }

  function previous() {
    const result = session.previousCard();
    if (result.action === "blocked") return;
    render(session.isPractice() ? "verification-input" : "flashcard");
  }

  function germanTitleElement(definition, tag = "p") {
    if (!definition.catalog.germanTitle) return null;
    const element = doc.createElement(tag);
    element.className = "lesson-title-de";
    element.lang = "de";
    element.textContent = definition.catalog.germanTitle;
    return element;
  }

  function classGlyph(lessonClass) {
    const glyph = doc.createElement("span");
    glyph.className = "class-glyph";
    glyph.setAttribute("aria-hidden", "true");
    if (lessonClassGlyphs[lessonClass.glyph]) {
      glyph.dataset.glyph = lessonClass.glyph;
      glyph.innerHTML = `<svg viewBox="0 0 24 24" focusable="false">${lessonClassGlyphs[lessonClass.glyph]}</svg>`;
    }
    return glyph;
  }

  function libraryGroups() {
    const groups = new Map(lessonClasses.map(lessonClass => [lessonClass.name, { lessonClass, lessonIds: [] }]));
    for (const [lessonId, definition] of Object.entries(definitions)) {
      const name = definition.catalog.className;
      if (!groups.has(name)) groups.set(name, { lessonClass: { name, glyph: null, summary: "" }, lessonIds: [] });
      groups.get(name).lessonIds.push(lessonId);
    }
    return [...groups.values()].filter(group => group.lessonIds.length);
  }

  function libraryCard(lessonId, lessonClass) {
    const definition = definitions[lessonId];
    const status = lessonStatus(definitions, learningState, lessonId);
    const catalog = definition.catalog;
    const article = doc.createElement("article");
    article.className = "library-section featured";
    const top = doc.createElement("div");
    top.className = "section-card-top";
    const heading = doc.createElement("div");
    heading.className = "section-heading";
    const title = doc.createElement("h4");
    title.textContent = definition.title;
    heading.append(...[title, germanTitleElement(definition)].filter(Boolean));
    top.append(classGlyph(lessonClass), heading);
    const outcome = doc.createElement("p");
    outcome.className = "section-outcome";
    outcome.textContent = catalog.outcome;
    const footer = doc.createElement("div");
    footer.className = "section-footer";
    const meta = doc.createElement("div");
    meta.className = "section-meta";
    const sequences = doc.createElement("span");
    sequences.textContent = counted(definition.stages.length, "етап", "етапи", "етапів");
    const level = doc.createElement("span");
    level.textContent = catalog.level || "A1";
    const coverageData = lessonCoverage(definitions, learningState, lessonId);
    const coverage = doc.createElement("span");
    coverage.textContent = `охоплено ${coveragePercent(coverageData)}%${coverageData.newTargets ? ` · ${counted(coverageData.newTargets, "нова ціль", "нові цілі", "нових цілей")}` : ""}`;
    meta.append(sequences, level, coverage);
    const badge = doc.createElement("span");
    badge.className = `status-badge ${status.key}`;
    badge.textContent = status.label;
    footer.append(meta, badge);
    const button = doc.createElement("button");
    button.type = "button";
    button.className = "primary-button";
    button.innerHTML = `<span>${actionLabel(definitions, learningState, lessonId)}</span><span aria-hidden="true">→</span>`;
    button.addEventListener("click", () => {
      selectDeck(lessonId);
      showView("practice");
    });
    article.append(top, outcome, footer, button);
    return article;
  }

  function renderLibrary() {
    $("library-total").textContent = counted(Object.keys(definitions).length, "урок", "уроки", "уроків");
    $("section-grid").replaceChildren(...libraryGroups().map(({ lessonClass, lessonIds }, groupIndex) => {
      const group = doc.createElement("section");
      group.className = "library-group";
      const headingId = `library-group-${groupIndex + 1}`;
      group.setAttribute("aria-labelledby", headingId);
      const header = doc.createElement("div");
      header.className = "library-group-header";
      const text = doc.createElement("div");
      const heading = doc.createElement("h3");
      heading.id = headingId;
      heading.textContent = lessonClass.name;
      text.append(heading);
      if (lessonClass.summary) {
        const summary = doc.createElement("p");
        summary.textContent = lessonClass.summary;
        text.append(summary);
      }
      const count = doc.createElement("span");
      count.className = "library-group-count";
      count.textContent = counted(lessonIds.length, "урок", "уроки", "уроків");
      header.append(classGlyph(lessonClass), text, count);
      const grid = doc.createElement("div");
      grid.className = "section-grid";
      grid.append(...lessonIds.map(lessonId => libraryCard(lessonId, lessonClass)));
      group.append(header, grid);
      return group;
    }));
  }

  function reviewLesson(lessonId) {
    const stage = reviewStage(definitions, learningState, lessonId);
    selectDeck(lessonId, stage.id);
    showView("practice");
  }

  function renderProgress() {
    const summary = activitySummary(learningState);
    const accuracy = summary.firstAttempts ? Math.round(summary.correct / summary.firstAttempts * 100) : 0;
    $("progress-accuracy").textContent = `${accuracy}%`;
    $("progress-streak").textContent = String(summary.streak);
    $("progress-streak-label").textContent = `${pluralForm(summary.streak, "день", "дні", "днів")} поспіль`;
    $("progress-reviewed").textContent = String(summary.weekly);
    const course = courseCoverage(definitions, learningState);
    $("progress-coverage").textContent = `${coveragePercent(course)}%`;
    $("progress-coverage-label").textContent = `охоплено ${coverageText(course)} курсу`;
    const recommended = recommendedLesson(definitions, learningState);
    const definition = definitions[recommended.id];
    $("lesson-history-note").textContent = summary.firstAttempts ? "За першими відповідями" : "Облік почнеться з першої відповіді у практиці";
    $("review-focus-button").textContent = recommended.status.key === "new" ? `Почати: ${definition.title} →` : `Повторити: ${definition.title} →`;
    $("review-focus-message").textContent = recommended.status.key === "due"
      ? `Час повторити урок «${definition.title}». Короткий підхід із різними завданнями допоможе краще запам’ятати матеріал.`
      : recommended.status.key === "new"
        ? `Почніть урок «${definition.title}», щоб опанувати нову навичку через приклади й пригадування.`
        : `Рекомендуємо урок «${definition.title}» з огляду на точність перших відповідей і час останньої практики.`;
    $("review-focus-button").onclick = () => reviewLesson(recommended.id);
    const sorted = Object.keys(definitions).sort((a, b) => {
      const priority = { due: 0, ready: 1, learning: 2, new: 3, mastered: 4 };
      return priority[lessonStatus(definitions, learningState, a).key] - priority[lessonStatus(definitions, learningState, b).key];
    });
    $("lesson-progress-list").replaceChildren(...sorted.map(lessonId => {
      const itemDef = definitions[lessonId];
      const lesson = lessonStateFrom(learningState, lessonId);
      const status = lessonStatus(definitions, learningState, lessonId);
      const accuracyValue = lessonAccuracy(lesson);
      const item = doc.createElement("article");
      item.className = "lesson-progress-card";
      const heading = doc.createElement("div");
      const title = doc.createElement("h4");
      const last = doc.createElement("span");
      title.textContent = itemDef.title;
      last.className = "lesson-last-practice";
      last.textContent = `${status.label} · ${relativePracticeTime(lesson.lastPracticedAt)}`;
      heading.append(...[title, germanTitleElement(itemDef), last].filter(Boolean));
      const details = doc.createElement("div");
      details.className = "lesson-progress-details";
      const accuracyNode = doc.createElement("strong");
      const accuracyLabel = doc.createElement("span");
      const attempts = doc.createElement("span");
      accuracyNode.textContent = accuracyValue === null ? "—" : `${accuracyValue}%`;
      accuracyLabel.textContent = "точність перших відповідей";
      attempts.textContent = lesson.firstAttempts ? counted(lesson.firstAttempts, "перша відповідь", "перші відповіді", "перших відповідей") : "Відповідей у практиці ще немає";
      const coverage = lessonCoverage(definitions, learningState, lessonId);
      const coverageNote = doc.createElement("span");
      coverageNote.className = "lesson-coverage";
      coverageNote.textContent = `охоплено ${coverageText(coverage)}${coverageRemainingNote(coverage)}${coverage.newTargets ? ` · ${counted(coverage.newTargets, "нова ціль", "нові цілі", "нових цілей")}` : ""}${coverageMasteryNote(definitions, learningState, lessonId)}`;
      details.append(accuracyNode, accuracyLabel, attempts, coverageNote);
      const button = doc.createElement("button");
      button.type = "button";
      button.className = "lesson-review-button";
      button.textContent = status.key === "new" ? "Почати →" : "Практика →";
      button.addEventListener("click", () => reviewLesson(lessonId));
      item.append(heading, details, button);
      return item;
    }));
  }

  function updateStats() {
    const summary = activitySummary(learningState);
    $("streak").textContent = String(summary.streak);
    $("streak-label").textContent = `${pluralForm(summary.streak, "день", "дні", "днів")} поспіль`;
    renderLibrary();
    renderProgress();
  }

  function showView(view) {
    session.persistPosition();
    doc.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === view));
    doc.querySelectorAll(".view").forEach(element => element.classList.add("hidden"));
    $(`${view}-view`).classList.remove("hidden");
    win.scrollTo?.(0, 0);
    updatePageTitle(view);
    if (view === "practice") {
      if (!learningState.activeSession) selectDeck(session.activeDeckId);
      else render(session.isPractice() ? "verification-input" : "flashcard");
    }
    if (view === "library") renderLibrary();
    if (view === "progress") renderProgress();
  }

  function renderAll() {
    if (session.deck.length) render();
    updateStats();
  }

  function restorePendingCompletion() {
    const pending = session.pendingCompletionForDisplay();
    if (!pending?.lessonId || !definitions[pending.lessonId]) return;
    const stageIndex = definitions[pending.lessonId].stages.findIndex(stage => stage.id === pending.sequenceId);
    if (stageIndex < 0) return;
    session.setActiveLocation(pending.lessonId, stageIndex);
    showCompletion(session.activeStage(), pending.session, pending.newMastery);
  }

  if (bindListeners) {
    $("bookmark").addEventListener("click", event => {
      event.stopPropagation();
      const saved = event.currentTarget.classList.toggle("saved");
      event.currentTarget.textContent = saved ? "♥" : "♡";
      event.currentTarget.setAttribute("aria-pressed", String(saved));
    });
    $("verification-input").addEventListener("input", event => {
      $("check-button").disabled = !session.answerVisualsShown() && !normalizeAnswer(event.target.value);
      session.updateDraftInput(event.target.value);
    });
    $("check-button").addEventListener("click", checkAnswer);
    $("continue-button").addEventListener("click", next);
    $("previous-button").addEventListener("click", previous);
    $("lesson-plan-link").addEventListener("click", () => {
      $("lesson-outline").scrollIntoView({ block: "nearest", behavior: "instant" });
      $("lesson-outline-title").focus({ preventScroll: true });
    });
    $("lesson-library").addEventListener("click", () => {
      showView("library");
      $("page-title").focus();
    });
    $("lesson-home").addEventListener("click", event => {
      event.preventDefault();
      $("lesson-library").click();
    });
    $("new-practice-portion").addEventListener("click", () => startNewPass());
    $("deck-guide-disclosure").addEventListener("toggle", () => {
      const open = $("deck-guide-disclosure").open;
      $("guide-toggle").setAttribute("aria-expanded", String(open));
    });
    $("guide-toggle").addEventListener("click", () => {
      $("deck-guide-disclosure").open = !$("deck-guide-disclosure").open;
    });
    $("completion-primary").addEventListener("click", () => {
      closeCompletion();
      completionPrimaryAction();
    });
    $("completion-secondary").addEventListener("click", () => {
      closeCompletion();
      completionSecondaryAction();
    });
    $("completion-library").addEventListener("click", () => {
      closeCompletion();
      showView("library");
    });
    doc.querySelectorAll(".nav-item").forEach(item => item.addEventListener("click", () => showView(item.dataset.view)));
    doc.addEventListener("keydown", event => {
      if (session.celebrating) {
        if (event.key === "Escape") {
          event.preventDefault();
          $("completion-library").click();
          return;
        }
        if (event.key === "Tab") {
          const focusable = [$("completion-primary"), $("completion-secondary"), $("completion-library")];
          const currentIndex = focusable.indexOf(doc.activeElement);
          const nextIndex = event.shiftKey
            ? (currentIndex <= 0 ? focusable.length - 1 : currentIndex - 1)
            : (currentIndex === focusable.length - 1 ? 0 : currentIndex + 1);
          event.preventDefault();
          focusable[nextIndex].focus();
        }
        return;
      }
      if ($("practice-view").classList.contains("hidden")) return;
      if (event.target.id === "verification-input") {
        if (event.key === "Enter") {
          event.preventDefault();
          checkAnswer();
        }
        return;
      }
      if (ElementCtor && event.target instanceof ElementCtor && event.target.closest("button, a, input, select, summary, [role='button']")) return;
      if (event.key === "Enter" && session.isPractice()) {
        event.preventDefault();
        checkAnswer();
        return;
      }
      if (event.key === " " && !session.isPractice()) {
        event.preventDefault();
        next();
        return;
      }
      if (event.key === "ArrowRight") next();
      if (event.key === "ArrowLeft") previous();
    });
    win.addEventListener?.("beforeunload", () => {
      if (learningState.activeSession) {
        learningState.activeSession.updatedAt = new Date().toISOString();
        localStore.setItem(STATE_STORAGE_KEY, JSON.stringify(learningState));
      }
    });
  }

  if (backfillLegacyTargets(definitions, learningState)) saveState(false);

  if (autoStart) {
    session.resumeInitialSession();
    renderAll();
    restorePendingCompletion();
    restoreState();
  }

  return {
    definitions,
    deckDefinitions: definitions,
    lessonCatalog,
    lessonClasses,
    lessonClassGlyphs,
    categoryLabels,
    categoryLabel,
    counted,
    pluralForm,
    inputCopy,
    genderLabels,
    ruleVisualKinds,
    sceneArt,
    standaloneOccurrence,
    slashRuns: (text, chunks = false) => slashRuns(doc, text, chunks),
    samplePass: (lessonId, stage) => samplePass(learningState, lessonId, stage),
    variantsForStage,
    answerMatches,
    lessonState: lessonId => lessonStateFrom(learningState, lessonId),
    lessonCoverage: lessonId => lessonCoverage(definitions, learningState, lessonId),
    coveragePercent,
    coverageText,
    coverageRemainingNote,
    coverageMasteryNote: lessonId => coverageMasteryNote(definitions, learningState, lessonId),
    completedStageWithNewTargets: lessonId => completedStageWithNewTargets(definitions, learningState, lessonId),
    recommendedStageIndex: lessonId => recommendedStageIndex(definitions, learningState, lessonId),
    reviewStage: lessonId => reviewStage(definitions, learningState, lessonId),
    actionLabel: lessonId => actionLabel(definitions, learningState, lessonId),
    stageIsComplete: (lessonId, stage) => stageIsComplete(learningState, lessonId, stage),
    backfillLegacyTargets: () => {
      if (backfillLegacyTargets(definitions, learningState)) saveState(false);
    },
    lessonChapters,
    lessonHasOpenAttempt: lessonId => lessonHasOpenAttempt(definitions, learningState, lessonId),
    sessionHasProgress,
    suspendedEntry: (lessonId, sequenceId) => suspendedEntry(learningState, lessonId, sequenceId),
    suspendActiveSession: (nextLessonId, nextStage) => session.suspendActiveSession(nextLessonId, nextStage),
    takeSuspendedSession: (lessonId, sequenceId) => session.takeSuspendedSession(lessonId, sequenceId),
    startStageAttempt: (fresh = false) => session.startStageAttempt(fresh),
    courseCoverage: () => courseCoverage(definitions, learningState),
    canResume: (lessonId, stage) => canResume(learningState, lessonId, stage),
    normalizeState,
    mergeState,
    lessonStatus: lessonId => lessonStatus(definitions, learningState, lessonId),
    persistState,
    restoreState,
    renderCorrection: (value, expected, response) => renderCorrection(doc, value, expected, response),
    feedbackExample,
    feedbackExplanation,
    feedbackOutcome,
    translationKey,
    contextVariant,
    renderLibrary,
    render,
    open(lessonId, stageIndex = 0) {
      session.setActiveLocation(lessonId, stageIndex);
      renderLessonPath();
    },
    resume() {
      session.resumeInitialSession();
      restorePendingCompletion();
    },
    show(card) {
      session.previewPracticeCard(card);
      render();
    },
    renderCard(lessonId, stageIndex, card, status = "") {
      session.previewCard(lessonId, stageIndex, card, status);
      render();
    },
    get activeStageIndex() { return session.activeStageIndex; },
    get state() { return learningState; },
    get card() { return session.card; },
    get index() { return session.index; },
    get phase() { return session.phase; },
    get celebrating() { return session.celebrating; },
    get compatibilityError() { return compatibilityError; }
  };
}
