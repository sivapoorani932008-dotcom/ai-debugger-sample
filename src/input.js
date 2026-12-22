const CONTROL_CODES = new Set([
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowUp",
  "KeyA",
  "KeyD",
  "KeyE",
  "KeyS",
  "KeyW",
  "Space",
]);

export class KeyboardInput {
  constructor(target) {
    this.target = target;
    this.pressedCodes = new Set();
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleKeyUp = this.handleKeyUp.bind(this);
    this.clearPressed = this.clearPressed.bind(this);
    this.started = false;
  }

  start() {
    if (this.started) {
      return;
    }

    this.target.addEventListener("keydown", this.handleKeyDown);
    this.target.addEventListener("keyup", this.handleKeyUp);
    this.target.addEventListener("blur", this.clearPressed);
    this.started = true;
  }

  stop() {
    if (!this.started) {
      return;
    }

    this.target.removeEventListener("keydown", this.handleKeyDown);
    this.target.removeEventListener("keyup", this.handleKeyUp);
    this.target.removeEventListener("blur", this.clearPressed);
    this.clearPressed();
    this.started = false;
  }

  snapshot() {
    return {
      down:
        this.pressedCodes.has("ArrowDown") || this.pressedCodes.has("KeyS"),
      left:
        this.pressedCodes.has("ArrowLeft") || this.pressedCodes.has("KeyA"),
      right:
        this.pressedCodes.has("ArrowRight") || this.pressedCodes.has("KeyD"),
      up:
        this.pressedCodes.has("ArrowUp") || this.pressedCodes.has("KeyW"),
      action: this.pressedCodes.has("Space"),
      interact: this.pressedCodes.has("KeyE"),
    };
  }

  handleKeyDown(event) {
    if (!CONTROL_CODES.has(event.code)) {
      return;
    }

    if (
      event.target instanceof Element &&
      event.target.closest("button, a, input, select, textarea, [contenteditable='true']")
    ) {
      return;
    }

    event.preventDefault();
    this.pressedCodes.add(event.code);
  }

  handleKeyUp(event) {
    this.pressedCodes.delete(event.code);
  }

  clearPressed() {
    this.pressedCodes.clear();
  }
}
