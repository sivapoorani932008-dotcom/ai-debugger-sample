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
    } = {},
  ) {
    if (!root) {
      throw new Error("GameUI requires a root element.");
    }

    this.levelNumber = root.querySelector("[data-level-number]");
    this.levelName = root.querySelector("[data-level-name]");
    this.inputStatus = root.querySelector("[data-input-status]");
    this.interactionStatus = root.querySelector("[data-interaction-status]");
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
    this.renderedChallengeId = null;
    this.handleClick = this.handleClick.bind(this);
    root.addEventListener("click", this.handleClick);

    if (
      !this.levelNumber ||
      !this.levelName ||
      !this.inputStatus ||
      !this.interactionStatus ||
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

    const solvedCount = debugging.solvedChallengeIds.length;
    const challengeCount = DEBUG_CHALLENGES.length;
    this.debuggingProgress.value = solvedCount;
    this.debuggingProgress.max = challengeCount;
    this.debuggingProgress.textContent = `${solvedCount} of ${challengeCount} malfunctions fixed`;

    if (debugging.complete) {
      this.debuggingTitle.textContent = "DEBUG SIMULATION COMPLETE";
      this.debuggingDiagnosis.textContent =
        "All three robot malfunctions are fixed. Great debugging!";
      this.debuggingFeedback.textContent = "ALL SYSTEMS OPERATIONAL";
      this.debuggingFeedback.dataset.feedbackType = "correct";
      this.debuggingCorrection.hidden = true;
      this.debuggingAction.hidden = false;
      this.debuggingAction.dataset.action = "replay";
      this.debuggingAction.textContent = "REPLAY DEBUG SIMULATION";
      if (this.renderedChallengeId !== "complete") {
        this.debuggingLines.replaceChildren();
        this.renderedChallengeId = "complete";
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
    this.debuggingFeedback.textContent = feedback?.message ?? "";
    this.debuggingFeedback.dataset.feedbackType = feedback?.type ?? "";
    this.debuggingCorrection.hidden = feedback?.type !== "correct";
    this.debuggingCorrection.textContent = feedback?.correction ?? "";
    this.debuggingAction.hidden = feedback?.type !== "correct";
    this.debuggingAction.dataset.action = "advance";
    this.debuggingAction.textContent =
      debugging.challengeIndex === challengeCount - 1
        ? "FINISH DEBUGGING"
        : "NEXT MALFUNCTION";
  }

  render(game) {
    const levelNumber = `LEVEL ${String(
      game.currentLevelIndex + 1,
    ).padStart(2, "0")} / ${String(game.levelCount).padStart(2, "0")}`;
    if (this.levelNumber.textContent !== levelNumber) {
      this.levelNumber.textContent = levelNumber;
    }

    if (this.levelName.textContent !== game.level.name) {
      this.levelName.textContent = game.level.name;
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

    this.renderDebugging(game.debugging);

    const feedback = game.interactionFeedback;
    let interactionStatus;
    if (game.debugging.active) {
      interactionStatus = "DEBUG SESSION ACTIVE";
    } else if (game.debugging.complete) {
      interactionStatus = "ALL MALFUNCTIONS DEBUGGED";
    } else if (feedback && game.elapsedSeconds < feedback.expiresAt) {
      interactionStatus = feedback.message;
    } else if (game.nearbyInteractiveObject) {
      interactionStatus = `PRESS E TO DEBUG: ${game.nearbyInteractiveObject.label}`;
    } else {
      interactionStatus =
        game.player.collisionTimer > 0
          ? game.player.collisionFeedback
          : "EXPLORE THE LAB";
    }
    if (this.interactionStatus.textContent.trim() !== interactionStatus) {
      this.interactionStatus.textContent = interactionStatus;
    }
  }

  destroy() {
    this.debuggingPanel.closest("[data-menu-screen]").removeEventListener(
      "click",
      this.handleClick,
    );
  }
}
