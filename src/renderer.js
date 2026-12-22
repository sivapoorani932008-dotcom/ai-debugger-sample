const GRID_SPACING = 42;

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

  render() {
    const { context, width, height } = this;

    context.clearRect(0, 0, width, height);
    context.strokeStyle = "rgba(77, 244, 220, 0.055)";
    context.lineWidth = 1;

    for (let x = GRID_SPACING; x < width; x += GRID_SPACING) {
      context.beginPath();
      context.moveTo(x, 0);
      context.lineTo(x, height);
      context.stroke();
    }

    for (let y = GRID_SPACING; y < height; y += GRID_SPACING) {
      context.beginPath();
      context.moveTo(0, y);
      context.lineTo(width, y);
      context.stroke();
    }

    const glow = context.createRadialGradient(
      width / 2,
      height / 2,
      12,
      width / 2,
      height / 2,
      Math.max(width, height) * 0.6,
    );
    glow.addColorStop(0, "rgba(25, 117, 119, 0.17)");
    glow.addColorStop(1, "rgba(7, 11, 18, 0)");
    context.fillStyle = glow;
    context.fillRect(0, 0, width, height);
  }

  destroy() {
    this.resizeObserver.disconnect();
  }
}
