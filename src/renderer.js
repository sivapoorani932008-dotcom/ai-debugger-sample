import { drawLabBackground } from "./lab-background.js";

export class CanvasRenderer {
  constructor(canvas) {
    if (!canvas) {
      throw new Error("CanvasRenderer requires a canvas element.");
    }

    this.canvas = canvas;
    this.context = canvas.getContext("2d");

    if (!this.context) {
      throw new Error("The browser could not create a 2D canvas context.");
    }

    this.resizeObserver = new ResizeObserver(() => {
      this.resize();
      this.render();
    });
    this.resizeObserver.observe(canvas);
    this.resize();
    this.render();
  }

  resize() {
    const bounds = this.canvas.getBoundingClientRect();
    this.pixelRatio = window.devicePixelRatio || 1;
    this.width = bounds.width;
    this.height = bounds.height;
    this.canvas.width = Math.round(this.width * this.pixelRatio);
    this.canvas.height = Math.round(this.height * this.pixelRatio);
    this.context.setTransform(this.pixelRatio, 0, 0, this.pixelRatio, 0, 0);
  }

  render(game = this.game) {
    const { context, width, height } = this;

    if (game) {
      this.game = game;
    }

    context.clearRect(0, 0, width, height);
    drawLabBackground(
      context,
      width,
      height,
      this.game?.elapsedSeconds ?? 0,
      this.game?.currentLevelIndex ?? 0,
    );
  }

  destroy() {
    this.resizeObserver.disconnect();
  }
}
