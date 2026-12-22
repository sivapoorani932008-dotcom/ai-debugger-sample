const canvas = document.querySelector("#game-canvas");
const context = canvas.getContext("2d");

function drawCanvasBackground() {
  const bounds = canvas.getBoundingClientRect();
  const pixelRatio = window.devicePixelRatio || 1;

  canvas.width = Math.round(bounds.width * pixelRatio);
  canvas.height = Math.round(bounds.height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const width = bounds.width;
  const height = bounds.height;
  const spacing = 42;

  context.clearRect(0, 0, width, height);
  context.strokeStyle = "rgba(77, 244, 220, 0.055)";
  context.lineWidth = 1;

  for (let x = spacing; x < width; x += spacing) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }

  for (let y = spacing; y < height; y += spacing) {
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

const resizeObserver = new ResizeObserver(drawCanvasBackground);
resizeObserver.observe(canvas);
drawCanvasBackground();
