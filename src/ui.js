import { DEBUG_CHALLENGES } from "./debug-challenges.js";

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
    } = {},
  ) {
    if (!root) {
      throw new Error("GameUI requires a root element.");
    }

    this.levelNumber = root.querySelector("[data-level-number]");
    this.levelName = root.querySelector("[data-level-name]");
    this.inputStatus = root.querySelector("[data-input-status]");
    this.interactionStatus = root.querySelector("[data-interaction-status]");
    this.levelIntro = root.querySelector("[data-level-intro]");
    this.levelGameplay = root.querySelector("[data-level-gameplay]");
    this.levelCompletePanel = root.querySelector("[data-level-complete]");
    this.levelCompleteTitle = root.querySelector("#level-complete-title");
    this.levelStartButton = root.querySelector('[data-level-action="start"]');
    this.levelReplayButton = root.querySelector('[data-level-action="replay"]');
    this.levelProgress = root.querySelector("[data-level-progress]");
    this.levelProgressLabel = root.querySelector("[data-level-progress-label]");
    this.levelCompleteProgress = root.querySelector(
      "[data-level-complete-progress]",
    );
    this.debuggingPanel = root.querySelector("[data-debugging-panel]");
    this.debuggingTitle = root.querySelector("[data-debugging-title]");
    this.debuggingDiagnosis = root.querySelector("[data-debugging-diagnosis]");
    this.debuggingProgress = root.querySelector("[data-debugging-progress]");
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
    this.renderedChallengeId = null;
    this.renderedLevelStarted = false;
    this.renderedLevelComplete = false;
    this.renderedFeedbackType = null;
    this.handleClick = this.handleClick.bind(this);
    root.addEventListener("click", this.handleClick);

    if (
      !this.levelNumber ||
      !this.levelName ||
      !this.inputStatus ||
      !this.interactionStatus ||
      !this.levelIntro ||
      !this.levelGameplay ||
      !this.levelCompletePanel ||
      !this.levelCompleteTitle ||
      !this.levelStartButton ||
      !this.levelReplayButton ||
      !this.levelProgress ||
      !this.levelProgressLabel ||
      !this.levelCompleteProgress ||
      !this.debuggingPanel ||
      !this.debuggingTitle ||
      !this.debuggingDiagnosis ||
      !this.debuggingProgress ||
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

  renderDebugging(debugging) {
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

    const challenge = DEBUG_CHALLENGES[debugging.challengeIndex];
    this.debuggingTitle.textContent = challenge.title;
    this.debuggingDiagnosis.textContent = challenge.diagnosis;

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
      if (wasHidden || actionHadFocus) {
        this.debuggingLines
          .querySelector("[data-debugging-line]")
          ?.focus();
      }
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
    const solvedCount = debugging.solvedChallengeIds.length;
    const feedbackType = feedback?.type ?? null;
    this.debuggingFeedback.textContent =
      feedbackType === "correct"
        ? `CHECKPOINT ${solvedCount} SAVED — ${feedback.message}`
        : (feedback?.message ?? "");
    this.debuggingFeedback.dataset.feedbackType = feedbackType ?? "";
    this.debuggingCorrection.hidden = feedbackType !== "correct";
    this.debuggingCorrection.textContent = feedback?.correction ?? "";
    this.debuggingAction.hidden = feedbackType !== "correct";
    this.debuggingAction.dataset.action = "advance";
    this.debuggingAction.textContent =
      debugging.challengeIndex === DEBUG_CHALLENGES.length - 1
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
    this.levelIntro.hidden = game.levelStarted || game.levelComplete;
    this.levelGameplay.hidden = !game.levelStarted || game.levelComplete;
    this.levelCompletePanel.hidden = !game.levelComplete;
    this.renderedLevelStarted = game.levelStarted;
    this.renderedLevelComplete = game.levelComplete;

    const levelNumber = `LEVEL ${String(
      game.currentLevelIndex + 1,
    ).padStart(2, "0")} / ${String(game.levelCount).padStart(2, "0")}`;
    if (this.levelNumber.textContent !== levelNumber) {
      this.levelNumber.textContent = levelNumber;
    }

    if (this.levelName.textContent !== game.level.name) {
      this.levelName.textContent = game.level.name;
    }

    const challengeCount = DEBUG_CHALLENGES.length;
    const solvedCount = game.debugging.solvedChallengeIds.length;
    this.levelProgress.value = solvedCount;
    this.levelProgress.max = challengeCount;
    this.levelProgressLabel.textContent =
      `CHECKPOINTS ${solvedCount} / ${challengeCount}`;
    this.levelCompleteProgress.textContent =
      `${solvedCount} / ${challengeCount} CHECKPOINTS SECURED`;

    const activeInputs = Object.entries(game.inputState)
      .filter(([, isPressed]) => isPressed)
      .map(([input]) => INPUT_LABELS[input]);

    const inputStatus = activeInputs.length
      ? `INPUT: ${activeInputs.join(" / ")}`
      : "KEYBOARD INPUT READY";
    if (this.inputStatus.textContent !== inputStatus) {
      this.inputStatus.textContent = inputStatus;
    }

    this.renderDebugging(game.debugging);

    const feedback = game.interactionFeedback;
    let interactionStatus;
    if (game.levelComplete) {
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
    if (isCompletingLevel) {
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
