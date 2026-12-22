const INPUT_LABELS = {
  up: "UP",
  down: "DOWN",
  left: "LEFT",
  right: "RIGHT",
  action: "ACTION",
};

export class GameUI {
  constructor(root) {
    if (!root) {
      throw new Error("GameUI requires a root element.");
    }

    this.levelNumber = root.querySelector("[data-level-number]");
    this.levelName = root.querySelector("[data-level-name]");
    this.inputStatus = root.querySelector("[data-input-status]");

    if (!this.levelNumber || !this.levelName || !this.inputStatus) {
      throw new Error("GameUI is missing one or more required UI elements.");
    }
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
  }
}
