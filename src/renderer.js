import { drawLabBackground } from "./lab-background.js";
import { drawDebugBot } from "./debugbot.js";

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
      this.game?.level.platforms ?? [],
      this.game?.level.objects ?? [],
    );
    if (this.game?.player) {
      const scaleX = width / 960;
      const scaleY = height / 540;
      const isPortrait = height > width;
      const botScale = isPortrait
        ? Math.min(1.6, scaleY / scaleX)
        : 1;
      const bot = isPortrait
        ? { ...this.game.player, x: 180, y: 480 }
        : this.game.player;

      context.save();
      context.scale(scaleX, scaleY);
      context.translate(bot.x, bot.y);
      context.scale(
        botScale * (this.game.player.facing < 0 ? -1 : 1),
        botScale,
      );
      drawDebugBot(context, { x: 0, y: 0 }, this.game.elapsedSeconds);
      context.restore();
    }
  }

  destroy() {
    this.resizeObserver.disconnect();
  }
}
