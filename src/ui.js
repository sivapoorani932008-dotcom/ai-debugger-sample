import {
  ADVANCED_DEBUG_CHALLENGES,
  DEBUG_CHALLENGES,
  ENVIRONMENT_SWITCH_CHALLENGES,
} from "./debug-challenges.js";
import {
  getCurrentDebugChallenge,
  LOW_DEBUG_ENERGY_THRESHOLD,
  MAX_DEBUG_ENERGY,
} from "./game.js";

const INPUT_LABELS = {
  up: "UP",
  down: "DOWN",
  left: "LEFT",
  right: "RIGHT",
  action: "ACTION",
  interact: "INTERACT",
};

export class GameUI {
  constructor(
    root,
    {
      onAnswer = () => {},
      onAdvance = () => {},
      onReplay = () => {},
      onClose = () => {},
      onStartLevel = () => {},
      onContinue = () => {},
      onRetryEnvironment = () => {},
      onContinueLevel3 = () => {},
      onTogglePause = () => {},
      onRestartLevel = () => {},
      onReturnToCompletion = () => {},
    } = {},
  ) {
    if (!root) {
      throw new Error("GameUI requires a root element.");
    }

    this.levelNumber = root.querySelector("[data-level-number]");
    this.levelName = root.querySelector("[data-level-name]");
    this.levelScreenLabel = root.querySelector("[data-level-screen-label]");
    this.levelHeading = root.querySelector("#ready-title");
    this.debugEnergy = root.querySelector("[data-debug-energy]");
    this.energyValue = root.querySelector("[data-energy-value]");
    this.energyProgress = root.querySelector("[data-energy-progress]");
    this.energyWarning = root.querySelector("[data-energy-warning]");
    this.inputStatus = root.querySelector("[data-input-status]");
    this.interactionStatus = root.querySelector("[data-interaction-status]");
    this.levelIntro = root.querySelector("[data-level-intro]");
    this.levelGameplay = root.querySelector("[data-level-gameplay]");
    this.levelCompletePanel = root.querySelector("[data-level-complete]");
    this.levelCompleteTitle = root.querySelector("#level-complete-title");
    this.levelNextPanel = root.querySelector("[data-level-next]");
    this.levelNextTitle = root.querySelector("#level-next-title");
    this.levelFailurePanel = root.querySelector("[data-level-failure]");
    this.levelFailureTitle = root.querySelector("#level-failure-title");
    this.level2CompletePanel = root.querySelector("[data-level2-complete]");
    this.level2CompleteTitle = root.querySelector("#level2-complete-title");
    this.level2CompleteProgress = root.querySelector(
      "[data-level2-complete-progress]",
    );
    this.level2CompleteScore = root.querySelector(
      "[data-level2-complete-score]",
    );
    this.level2CompleteEnergy = root.querySelector(
      "[data-level2-complete-energy]",
    );
    this.level2ContinueButton = root.querySelector(
      '[data-level-action="continue-level3"]',
    );
    this.level2ReplayButton = root.querySelector(
      '[data-level-action="replay-level2"]',
    );
    this.gameCompletePanel = root.querySelector("[data-game-complete]");
    this.gameCompleteTitle = root.querySelector("#game-complete-title");
    this.gameCompleteScore = root.querySelector("[data-game-complete-score]");
    this.gameReplayButton = root.querySelector(
      '[data-level-action="replay-game"]',
    );
    this.hudTimer = root.querySelector("[data-game-timer]");
    this.pauseButton = root.querySelector('[data-level-action="toggle-pause"]');
    this.restartButton = root.querySelector(
      '[data-level-action="restart-level"]',
    );
    this.environmentStatus = root.querySelector("[data-environment-status]");
    this.levelStartButton = root.querySelector('[data-level-action="start"]');
    this.levelReplayButton = root.querySelector('[data-level-action="replay"]');
    this.levelContinueButton = root.querySelector(
      '[data-level-action="continue"]',
    );
    this.levelReturnButton = root.querySelector(
      '[data-level-action="return-to-complete"]',
    );
    this.levelFailureRetryButton = root.querySelector(
      '[data-level-action="retry-environment"]',
    );
    this.levelFailureReturnButton = root.querySelector(
      '[data-level-action="failure-return"]',
    );
    this.levelProgress = root.querySelector("[data-level-progress]");
    this.levelProgressLabel = root.querySelector("[data-level-progress-label]");
    this.levelScore = root.querySelector("[data-level-score]");
    this.levelCompleteProgress = root.querySelector(
      "[data-level-complete-progress]",
    );
    this.levelCompleteScore = root.querySelector(
      "[data-level-complete-score]",
    );
    this.debuggingPanel = root.querySelector("[data-debugging-panel]");
    this.debuggingEyebrow = root.querySelector("[data-debugging-eyebrow]");
    this.debuggingTitle = root.querySelector("[data-debugging-title]");
    this.debuggingDiagnosis = root.querySelector("[data-debugging-diagnosis]");
    this.debuggingProgressLabel = root.querySelector(
      "[data-debugging-progress-label]",
    );
    this.debuggingProgress = root.querySelector("[data-debugging-progress]");
    this.debuggingHint = root.querySelector("[data-debugging-hint]");
    this.debuggingLines = root.querySelector("[data-debugging-lines]");
    this.debuggingFeedback = root.querySelector("[data-debugging-feedback]");
    this.debuggingCorrection = root.querySelector("[data-debugging-correction]");
    this.debuggingAction = root.querySelector("[data-debugging-action]");
    this.debuggingClose = root.querySelector("[data-debugging-close]");
    this.onAnswer = onAnswer;
    this.onAdvance = onAdvance;
    this.onReplay = onReplay;
    this.onClose = onClose;
    this.onStartLevel = onStartLevel;
    this.onContinue = onContinue;
    this.onRetryEnvironment = onRetryEnvironment;
    this.onContinueLevel3 = onContinueLevel3;
    this.onTogglePause = onTogglePause;
    this.onRestartLevel = onRestartLevel;
    this.onReturnToCompletion = onReturnToCompletion;
    this.renderedChallengeId = null;
    this.renderedLevelStarted = false;
    this.renderedLevelComplete = false;
    this.renderedNextLevelPreview = false;
    this.renderedResourceFailure = false;
    this.renderedLevel2Complete = false;
    this.renderedGameComplete = false;
    this.renderedFeedbackType = null;
    this.handleClick = this.handleClick.bind(this);
    root.addEventListener("click", this.handleClick);

    if (
      !this.levelNumber ||
      !this.levelName ||
      !this.levelScreenLabel ||
      !this.levelHeading ||
      !this.debugEnergy ||
      !this.energyValue ||
      !this.energyProgress ||
      !this.energyWarning ||
      !this.inputStatus ||
      !this.interactionStatus ||
      !this.levelIntro ||
      !this.levelGameplay ||
      !this.levelCompletePanel ||
      !this.levelCompleteTitle ||
      !this.levelNextPanel ||
      !this.levelNextTitle ||
      !this.levelFailurePanel ||
      !this.levelFailureTitle ||
      !this.level2CompletePanel ||
      !this.level2CompleteTitle ||
      !this.level2CompleteProgress ||
      !this.level2CompleteScore ||
      !this.level2CompleteEnergy ||
      !this.level2ContinueButton ||
      !this.level2ReplayButton ||
      !this.gameCompletePanel ||
      !this.gameCompleteTitle ||
      !this.gameCompleteScore ||
      !this.gameReplayButton ||
      !this.environmentStatus ||
      !this.levelStartButton ||
      !this.levelReplayButton ||
      !this.levelContinueButton ||
      !this.levelReturnButton ||
      !this.levelFailureRetryButton ||
      !this.levelFailureReturnButton ||
      !this.levelProgress ||
      !this.levelProgressLabel ||
      !this.levelScore ||
      !this.levelCompleteProgress ||
      !this.levelCompleteScore ||
      !this.debuggingPanel ||
      !this.debuggingEyebrow ||
      !this.debuggingTitle ||
      !this.debuggingDiagnosis ||
      !this.debuggingProgressLabel ||
      !this.debuggingProgress ||
      !this.debuggingHint ||
      !this.debuggingLines ||
      !this.debuggingFeedback ||
      !this.debuggingCorrection ||
      !this.debuggingAction ||
      !this.debuggingClose
    ) {
      throw new Error("GameUI is missing one or more required UI elements.");
    }
  }

  handleClick(event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const levelAction = event.target.closest("[data-level-action]");
    if (levelAction === this.levelStartButton) {
      this.onStartLevel();
      return;
    }
    if (levelAction === this.levelReplayButton) {
      this.onReplay();
      return;
    }
    if (levelAction === this.levelContinueButton) {
      this.onContinue();
      return;
    }
    if (levelAction === this.levelReturnButton) {
      this.onReturnToCompletion();
      return;
    }
    if (levelAction === this.levelFailureRetryButton) {
      this.onRetryEnvironment();
      return;
    }
    if (levelAction === this.levelFailureReturnButton) {
      this.onReturnToCompletion();
      return;
    }
    if (levelAction === this.level2ContinueButton) {
      this.onContinueLevel3();
      return;
    }
    if (levelAction === this.level2ReplayButton) {
      this.onRetryEnvironment();
      return;
    }
    if (levelAction === this.gameReplayButton) {
      this.onReplay();
      return;
    }
    if (levelAction === this.pauseButton) {
      this.onTogglePause();
      return;
    }
    if (levelAction === this.restartButton) {
      this.onRestartLevel();
      return;
    }

    const lineButton = event.target.closest("[data-debugging-line]");
    if (lineButton && this.debuggingLines.contains(lineButton)) {
      this.onAnswer(lineButton.dataset.debuggingLine);
      return;
    }

    const action = event.target.closest("[data-debugging-action]");
    if (action === this.debuggingAction) {
      if (action.dataset.action === "replay") {
        this.onReplay();
      } else {
        this.onAdvance();
      }
      return;
    }

    if (event.target.closest("[data-debugging-close]") === this.debuggingClose) {
      this.onClose();
    }
  }

  renderDebugging(debugging, game) {
    const panelHadFocus = this.debuggingPanel.contains(document.activeElement);
    const wasHidden = this.debuggingPanel.hidden;
    const actionHadFocus = document.activeElement === this.debuggingAction;
    this.debuggingPanel.hidden = !debugging.active;
    if (!debugging.active) {
      if (panelHadFocus) {
        this.interactionStatus.focus();
      }
      return;
    }

    const isSwitchPuzzle = debugging.context === "environment-switch";
    const isAdvancedPuzzle = debugging.context === "advanced-core";
    const challenge = getCurrentDebugChallenge(debugging);
    this.debuggingTitle.textContent = challenge.title;
    this.debuggingDiagnosis.textContent = challenge.diagnosis;
    const progressLabel = isAdvancedPuzzle
      ? "LEVEL 3 CORE PANELS"
      : isSwitchPuzzle
        ? "LEVEL 2 SWITCH SYSTEMS"
        : "LEVEL 1 CHECKPOINTS";
    if (this.debuggingProgressLabel.textContent !== progressLabel) {
      this.debuggingProgressLabel.textContent = progressLabel;
    }
    const progressValue = isAdvancedPuzzle
      ? game.solvedAdvancedIds.length
      : isSwitchPuzzle
        ? game.solvedSwitchIds.length
        : debugging.solvedChallengeIds.length;
    const progressMax = isAdvancedPuzzle
      ? ADVANCED_DEBUG_CHALLENGES.length
      : isSwitchPuzzle
        ? ENVIRONMENT_SWITCH_CHALLENGES.length
        : DEBUG_CHALLENGES.length;
    if (this.debuggingProgress.value !== progressValue) {
      this.debuggingProgress.value = progressValue;
    }
    if (this.debuggingProgress.max !== progressMax) {
      this.debuggingProgress.max = progressMax;
    }
    const progressDescription = isAdvancedPuzzle
      ? `${progressValue} of ${progressMax} core panels stabilized`
      : isSwitchPuzzle
        ? `${progressValue} of ${progressMax} switch diagnostics repaired`
        : `${progressValue} of ${progressMax} checkpoints saved`;
    if (this.debuggingProgress.textContent !== progressDescription) {
      this.debuggingProgress.textContent = progressDescription;
    }
    const hint = isSwitchPuzzle
      ? "Select the faulty condition to repair and activate this switch."
      : "Read each line and select the condition that prevents the robot from working.";
    if (this.debuggingHint.textContent !== hint) {
      this.debuggingHint.textContent = hint;
    }
    const eyebrow = isSwitchPuzzle
      ? 'SYSTEM DIAGNOSTICS <span>//</span> SELECT THE BUG'
      : 'ROBOT DIAGNOSTICS <span>//</span> SELECT THE BUG';
    if (this.debuggingEyebrow.innerHTML !== eyebrow) {
      this.debuggingEyebrow.innerHTML = eyebrow;
    }

    if (this.renderedChallengeId !== challenge.id) {
      this.debuggingLines.replaceChildren(
        ...challenge.lines.map((line, index) => {
          const item = document.createElement("li");
          const button = document.createElement("button");
          const lineNumber = document.createElement("span");
          const code = document.createElement("code");
          button.type = "button";
          button.dataset.debuggingLine = line.id;
          lineNumber.className = "code-line-number";
          lineNumber.textContent = String(index + 1).padStart(2, "0");
          code.textContent = line.code;
          button.append(lineNumber, code);
          item.append(button);
          return item;
        }),
      );
      this.renderedChallengeId = challenge.id;
    }
    if (wasHidden || actionHadFocus) {
      this.debuggingLines
        .querySelector("[data-debugging-line]")
        ?.focus();
    }

    for (const button of this.debuggingLines.querySelectorAll(
      "[data-debugging-line]",
    )) {
      button.disabled = debugging.feedback?.type === "correct";
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.debuggingLine === debugging.selectedLineId),
      );
    }

    const feedback = debugging.feedback;
    const solvedCount = isSwitchPuzzle
      ? game.solvedSwitchIds.length
      : debugging.solvedChallengeIds.length;
    const feedbackType = feedback?.type ?? null;
    const successPrefix = isSwitchPuzzle
      ? `SWITCH ${solvedCount} / ${ENVIRONMENT_SWITCH_CHALLENGES.length} FIXED`
      : `CHECKPOINT ${solvedCount} SAVED`;
    const successReward = isSwitchPuzzle
      ? ` · +${feedback?.pointsEarned ?? 0} POINTS · ${
          feedback?.energyRestored
            ? `+${feedback.energyRestored} ENERGY`
            : "ENERGY AT MAXIMUM"
        }`
      : ` · +${feedback?.pointsEarned ?? 0} POINTS`;
    this.debuggingFeedback.textContent =
      feedbackType === "correct"
        ? `${successPrefix}${successReward} — ${feedback.message}`
        : (feedback?.message ?? "");
    this.debuggingFeedback.dataset.feedbackType = feedbackType ?? "";
    this.debuggingCorrection.hidden = feedbackType !== "correct";
    this.debuggingCorrection.textContent = feedback?.correction ?? "";
    this.debuggingAction.hidden = feedbackType !== "correct";
    this.debuggingAction.dataset.action = "advance";
    this.debuggingAction.textContent = isSwitchPuzzle
      ? "REPAIR AND ACTIVATE SWITCH"
      : debugging.challengeIndex === DEBUG_CHALLENGES.length - 1
        ? "COMPLETE LEVEL 1"
        : "RETURN TO LAB";
    if (
      feedbackType === "correct" &&
      (this.renderedFeedbackType !== "correct" || wasHidden)
    ) {
      this.debuggingAction.focus();
    }
    this.renderedFeedbackType = feedbackType;
  }

  render(game) {
    const isStartingLevel =
      game.levelStarted && !this.renderedLevelStarted && !game.levelComplete;
    const isCompletingLevel =
      game.levelComplete && !this.renderedLevelComplete;
    const isReplayingLevel =
      this.renderedLevelComplete && !game.levelComplete && game.levelStarted;
    const isOpeningNextLevel =
      game.nextLevelPreview && !this.renderedNextLevelPreview;
    const isReturningToCompletion =
      this.renderedNextLevelPreview && !game.nextLevelPreview;
    const isResourceFailure =
      game.resourceFailure && !this.renderedResourceFailure;
    const isRetryingResourceFailure =
      this.renderedResourceFailure && !game.resourceFailure;
    const isCompletingLevel2 =
      game.level2Complete && !this.renderedLevel2Complete;
    const isCompletingGame =
      game.gameComplete && !this.renderedGameComplete;
    const isSwitchPuzzle =
      game.debugging.active &&
      game.debugging.context === "environment-switch";
    this.levelIntro.hidden = game.levelStarted || game.levelComplete;
    this.levelGameplay.hidden = isSwitchPuzzle
      ? false
      : !game.levelStarted ||
        game.levelComplete ||
        game.resourceFailure ||
        game.level2Complete ||
        game.gameComplete;
    this.levelCompletePanel.hidden =
      !game.levelComplete || game.nextLevelPreview;
    this.levelNextPanel.hidden =
      !game.nextLevelPreview ||
      isSwitchPuzzle ||
      game.resourceFailure ||
      game.level2Complete ||
      game.gameComplete;
    this.levelFailurePanel.hidden = !game.resourceFailure;
    this.level2CompletePanel.hidden = !game.level2Complete;
    this.gameCompletePanel.hidden = !game.gameComplete;
    this.gameCompleteScore.textContent = `${game.score} POINTS`;
    this.level2CompleteProgress.textContent =
      `${game.solvedSwitchIds.length} / ${ENVIRONMENT_SWITCH_CHALLENGES.length} SYSTEMS FIXED`;
    this.level2CompleteScore.textContent = `${game.score} POINTS`;
    this.level2CompleteEnergy.textContent =
      `${game.debugEnergy} / ${MAX_DEBUG_ENERGY} ENERGY`;
    this.debugEnergy.hidden = !game.environmentPreview;
    if (this.hudTimer) {
      const totalSeconds = Math.floor(game.gameTimerSeconds ?? 0);
      const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
      const seconds = String(totalSeconds % 60).padStart(2, "0");
      const formattedTime = `${minutes}:${seconds}`;
      if (this.hudTimer.textContent !== formattedTime) {
        this.hudTimer.textContent = formattedTime;
      }
    }
    if (this.pauseButton) {
      this.pauseButton.setAttribute("aria-pressed", String(Boolean(game.paused)));
      this.pauseButton.textContent = game.paused ? "RESUME" : "PAUSE";
    }
    const energyValue = `${game.debugEnergy} / ${MAX_DEBUG_ENERGY}`;
    if (this.energyValue.textContent !== energyValue) {
      this.energyValue.textContent = energyValue;
    }
    if (this.energyProgress.value !== game.debugEnergy) {
      this.energyProgress.value = game.debugEnergy;
    }
    if (this.energyProgress.max !== MAX_DEBUG_ENERGY) {
      this.energyProgress.max = MAX_DEBUG_ENERGY;
    }
    const energyProgressText =
      `${game.debugEnergy} of ${MAX_DEBUG_ENERGY} debugging energy`;
    if (this.energyProgress.textContent !== energyProgressText) {
      this.energyProgress.textContent = energyProgressText;
    }
    const energyWarning = game.resourceFailure
      ? "DEBUGGING ENERGY DEPLETED — LEVEL 2 FAILED"
      : game.debugEnergy <= LOW_DEBUG_ENERGY_THRESHOLD
        ? "LOW ENERGY — THE NEXT INCORRECT ANSWER FAILS LEVEL 2"
        : "";
    if (this.energyWarning.textContent !== energyWarning) {
      this.energyWarning.textContent = energyWarning;
    }
    this.energyWarning.hidden = !energyWarning;
    if (isOpeningNextLevel || isReturningToCompletion) {
      this.levelScreenLabel.innerHTML = game.nextLevelPreview
        ? 'LEVEL 02 <span>//</span> ENVIRONMENT PREVIEW'
        : 'LEVEL 01 <span>//</span> TRAINING SIMULATION';
      this.levelHeading.textContent = game.nextLevelPreview
        ? "DATA STREAM"
        : "DEBUGGING BASICS";
    }
    this.renderedLevelStarted = game.levelStarted;
    this.renderedLevelComplete = game.levelComplete;
    this.renderedNextLevelPreview = game.nextLevelPreview;
    this.renderedResourceFailure = game.resourceFailure;
    this.renderedLevel2Complete = game.level2Complete;
    this.renderedGameComplete = game.gameComplete;

    const levelNumber = `LEVEL ${String(
      game.currentLevelIndex + 1,
    ).padStart(2, "0")} / ${String(game.levelCount).padStart(2, "0")}`;
    if (this.levelNumber.textContent !== levelNumber) {
      this.levelNumber.textContent = levelNumber;
    }

    if (this.levelName.textContent !== game.level.name) {
      this.levelName.textContent = game.level.name;
    }

    const switchPuzzle = game.debugging.context === "environment-switch";
    const advancedPuzzle = game.currentLevelIndex === 2;
    const challengeCount = advancedPuzzle
      ? ADVANCED_DEBUG_CHALLENGES.length
      : switchPuzzle
        ? ENVIRONMENT_SWITCH_CHALLENGES.length
        : DEBUG_CHALLENGES.length;
    const solvedCount = advancedPuzzle
      ? game.solvedAdvancedIds.length
      : switchPuzzle
        ? game.solvedSwitchIds.length
        : game.debugging.solvedChallengeIds.length;
    this.levelProgress.value = solvedCount;
    this.levelProgress.max = challengeCount;
    this.levelProgressLabel.textContent = advancedPuzzle
      ? `CORE PANELS ${solvedCount} / ${challengeCount}`
      : switchPuzzle
        ? `SWITCHES ${solvedCount} / ${challengeCount}`
        : `CHECKPOINTS ${solvedCount} / ${challengeCount}`;
    this.levelProgress.textContent = advancedPuzzle
      ? `${solvedCount} of ${challengeCount} core panels stabilized`
      : switchPuzzle
        ? `${solvedCount} of ${challengeCount} switches repaired`
        : `${solvedCount} of ${challengeCount} checkpoints`;
    this.levelScore.textContent = String(game.score).padStart(4, "0");
    this.levelCompleteProgress.textContent =
      `${solvedCount} / ${challengeCount} CHECKPOINTS SECURED`;
    this.levelCompleteScore.textContent = `${game.score} POINTS`;

    let environmentStatus = "MOVE THROUGH THE DATA LAB WITH ARROW KEYS OR A / D";
    if (game.environmentFeedback) {
      environmentStatus = game.environmentFeedback;
    } else if (game.environmentPreview && game.nearbyInteractiveObject) {
      const object = game.nearbyInteractiveObject;
      if (object.kind === "environment-switch") {
        if (
          object.requiresActiveSwitchId &&
          !game.level.objects.find(
            (candidate) =>
              candidate.id === object.requiresActiveSwitchId && candidate.active,
          )
        ) {
          environmentStatus = "ACTIVATE PLATFORM POWER BEFORE SECURITY";
        } else if (!object.repaired) {
          environmentStatus = `PRESS E TO DEBUG: ${object.label}`;
        } else {
          environmentStatus = `PRESS E TO TOGGLE: ${object.label}`;
        }
      } else if (object.kind === "locked-door") {
        environmentStatus = object.unlocked
          ? "DATA VAULT ACCESS GRANTED"
          : "DATA VAULT LOCKED — FIND THE SECURITY SWITCH";
      } else if (object.kind === "data-node") {
        environmentStatus = "PRESS E TO INSPECT: DATA NODE";
      }
    }
    if (this.environmentStatus.textContent !== environmentStatus) {
      this.environmentStatus.textContent = environmentStatus;
    }

    const activeInputs = Object.entries(game.inputState)
      .filter(([, isPressed]) => isPressed)
      .map(([input]) => INPUT_LABELS[input]);

    const inputStatus = activeInputs.length
      ? `INPUT: ${activeInputs.join(" / ")}`
      : "KEYBOARD INPUT READY";
    if (this.inputStatus.textContent !== inputStatus) {
      this.inputStatus.textContent = inputStatus;
    }

    this.renderDebugging(game.debugging, game);

    const feedback = game.interactionFeedback;
    let interactionStatus;
    if (game.environmentPreview && game.debugging.active) {
      interactionStatus = "LEVEL 2 SWITCH DIAGNOSTIC ACTIVE";
    } else if (game.levelComplete && !game.environmentPreview) {
      interactionStatus = "LEVEL 1 COMPLETE — ALL CHECKPOINTS SECURED";
    } else if (!game.levelStarted) {
      interactionStatus = "";
    } else if (game.debugging.active) {
      interactionStatus = "DEBUG SESSION ACTIVE";
    } else if (game.checkpointMessage) {
      interactionStatus = game.checkpointMessage;
    } else if (feedback && game.elapsedSeconds < feedback.expiresAt) {
      interactionStatus = feedback.message;
    } else if (game.nearbyInteractiveObject) {
      if (game.debugging.feedback?.type === "correct") {
        interactionStatus = "PRESS E TO CONTINUE FROM THE SAVED CHECKPOINT";
      } else {
        const progress =
          game.debugging.solvedChallengeIds.length > 0
            ? ` (${game.debugging.challengeIndex + 1}/${challengeCount})`
            : "";
        interactionStatus =
          `PRESS E TO DEBUG: ${game.nearbyInteractiveObject.label}${progress}`;
      }
    } else {
      interactionStatus =
        game.player.collisionTimer > 0
          ? game.player.collisionFeedback
          : "MOVE TO THE DEBUG TERMINAL WITH ARROW KEYS OR A / D";
    }
    if (this.interactionStatus.textContent.trim() !== interactionStatus) {
      this.interactionStatus.textContent = interactionStatus;
    }
    if (isCompletingGame) {
      this.gameCompleteTitle.focus();
    } else if (isCompletingLevel2) {
      this.level2CompleteTitle.focus();
    } else if (isResourceFailure) {
      this.levelFailureTitle.focus();
    } else if (isRetryingResourceFailure) {
      this.levelNextTitle.focus();
    } else if (isCompletingLevel) {
      this.levelCompleteTitle.focus();
    } else if (isOpeningNextLevel) {
      this.levelNextTitle.focus();
    } else if (isReturningToCompletion) {
      this.levelCompleteTitle.focus();
    } else if (isStartingLevel || isReplayingLevel) {
      this.interactionStatus.focus();
    }
  }

  destroy() {
    this.debuggingPanel.closest("[data-menu-screen]").removeEventListener(
      "click",
      this.handleClick,
    );
  }
}
