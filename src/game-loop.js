export class GameLoop {
  constructor(update, render) {
    this.update = update;
    this.render = render;
    this.running = false;
    this.requestId = null;
    this.previousTime = null;
    this.frame = this.frame.bind(this);
  }

  start() {
    if (this.running) {
      return;
    }

    this.running = true;
    this.requestId = requestAnimationFrame(this.frame);
  }

  stop() {
    if (!this.running) {
      return;
    }

    this.running = false;
    cancelAnimationFrame(this.requestId);
    this.requestId = null;
    this.previousTime = null;
  }

  frame(timestamp) {
    if (!this.running) {
      return;
    }

    const deltaSeconds =
      this.previousTime === null
        ? 0
        : Math.min((timestamp - this.previousTime) / 1000, 0.1);
    this.previousTime = timestamp;

    this.update(deltaSeconds);
    if (!this.running) {
      return;
    }

    this.render();
    if (this.running) {
      this.requestId = requestAnimationFrame(this.frame);
    }
  }
}
