function roundedRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function drawLimb(context, startX, startY, endX, endY, thickness) {
  context.beginPath();
  context.moveTo(startX, startY);
  context.lineTo(endX, endY);
  context.strokeStyle = "#263947";
  context.lineWidth = thickness;
  context.lineCap = "round";
  context.stroke();
}

export function drawDebugBot(context, player, elapsedSeconds) {
  const { x, y } = player;
  const time = Math.max(0, elapsedSeconds);
  const isWalking = player.grounded && Math.abs(player.velocityX) > 10;
  const gait = isWalking ? Math.sin(time * 12) : 0;
  const floatOffset = player.grounded
    ? isWalking
      ? Math.abs(gait) * 1.4
      : Math.sin(time * 1.65) * 2.4
    : 0;
  const armMotion = isWalking ? gait * 2.7 : Math.sin(time * 1.2) * 1.5;
  const eyeGlow = 8 + (Math.sin(time * 2.2) + 1) * 2.5;
  const botY = y + floatOffset;
  const leftStep = isWalking ? gait * 2.5 : 0;
  const rightStep = -leftStep;
  const shellGradient = context.createLinearGradient(x - 18, 0, x + 18, 0);
  shellGradient.addColorStop(0, "#b9d1db");
  shellGradient.addColorStop(0.28, "#f4fbff");
  shellGradient.addColorStop(0.72, "#e1edf3");
  shellGradient.addColorStop(1, "#9cb6c2");

  context.save();

  context.beginPath();
  context.ellipse(x, y + 1, 25 + floatOffset * 0.4, 4, 0, 0, Math.PI * 2);
  context.fillStyle = "rgba(1, 8, 15, 0.38)";
  context.fill();

  context.strokeStyle = "#405867";
  context.lineWidth = 2.2;
  context.beginPath();
  context.moveTo(x - 6, botY - 19);
  context.lineTo(x - 7, botY - 8 + leftStep);
  context.moveTo(x + 6, botY - 19);
  context.lineTo(x + 7, botY - 8 + rightStep);
  context.stroke();

  context.beginPath();
  context.arc(x - 6, botY - 18 + leftStep, 3.2, 0, Math.PI * 2);
  context.arc(x + 6, botY - 18 + rightStep, 3.2, 0, Math.PI * 2);
  context.fillStyle = "#607d8b";
  context.fill();

  roundedRect(context, x - 13, botY - 12 + leftStep, 12, 8, 3);
  context.fillStyle = "#172b39";
  context.fill();
  roundedRect(context, x + 1, botY - 12 + rightStep, 12, 8, 3);
  context.fill();

  context.beginPath();
  context.ellipse(x - 9, botY - 4 + leftStep, 8, 3.5, 0, 0, Math.PI * 2);
  context.ellipse(x + 9, botY - 4 + rightStep, 8, 3.5, 0, 0, Math.PI * 2);
  context.fillStyle = shellGradient;
  context.fill();
  context.strokeStyle = "#647e8c";
  context.lineWidth = 0.8;
  context.stroke();

  drawLimb(context, x - 15, botY - 41, x - 23, botY - 34 + armMotion, 5);
  drawLimb(context, x + 15, botY - 41, x + 23, botY - 34 - armMotion, 5);

  context.beginPath();
  context.arc(x - 23, botY - 34 + armMotion, 3.2, 0, Math.PI * 2);
  context.arc(x + 23, botY - 34 - armMotion, 3.2, 0, Math.PI * 2);
  context.fillStyle = "#607d8b";
  context.fill();

  roundedRect(context, x - 27, botY - 30 + armMotion, 7, 11, 3);
  context.fillStyle = shellGradient;
  context.fill();
  roundedRect(context, x + 20, botY - 30 - armMotion, 7, 11, 3);
  context.fill();

  roundedRect(context, x - 17, botY - 48, 34, 30, 8);
  context.fillStyle = shellGradient;
  context.fill();
  context.strokeStyle = "#78909d";
  context.lineWidth = 1;
  context.stroke();

  roundedRect(context, x - 11, botY - 41, 22, 16, 5);
  context.fillStyle = "#122735";
  context.fill();
  context.strokeStyle = "rgba(77, 244, 220, 0.28)";
  context.lineWidth = 0.8;
  context.stroke();

  roundedRect(context, x - 4, botY - 36, 8, 3, 1.5);
  context.fillStyle = "#607d8b";
  context.fill();
  context.beginPath();
  context.arc(x - 5.5, botY - 32, 1.2, 0, Math.PI * 2);
  context.arc(x + 5.5, botY - 32, 1.2, 0, Math.PI * 2);
  context.fillStyle = "#91a8b3";
  context.fill();

  roundedRect(context, x - 21, botY - 69, 42, 34, 11);
  context.fillStyle = shellGradient;
  context.fill();
  context.strokeStyle = "#819aa7";
  context.lineWidth = 1;
  context.stroke();

  roundedRect(context, x - 16, botY - 64, 32, 22, 8);
  context.fillStyle = "#102633";
  context.fill();
  context.strokeStyle = "rgba(77, 244, 220, 0.3)";
  context.lineWidth = 0.8;
  context.stroke();

  roundedRect(context, x - 23, botY - 58, 4, 12, 2);
  context.fillStyle = "#4df4dc";
  context.shadowColor = "#4df4dc";
  context.shadowBlur = 5;
  context.fill();
  roundedRect(context, x + 19, botY - 58, 4, 12, 2);
  context.fill();
  context.shadowBlur = 0;

  context.beginPath();
  context.ellipse(x - 7, botY - 53, 3.3, 4, 0, 0, Math.PI * 2);
  context.ellipse(x + 7, botY - 53, 3.3, 4, 0, 0, Math.PI * 2);
  context.fillStyle = "#4df4dc";
  context.shadowColor = "#4df4dc";
  context.shadowBlur = eyeGlow;
  context.fill();
  context.shadowBlur = 0;

  context.beginPath();
  context.arc(x, botY - 77, 2, Math.PI, 0);
  context.strokeStyle = "#768f9b";
  context.lineWidth = 1.5;
  context.stroke();
  context.beginPath();
  context.arc(x, botY - 78, 2, 0, Math.PI * 2);
  context.fillStyle = "#4df4dc";
  context.shadowColor = "#4df4dc";
  context.shadowBlur = 5;
  context.fill();
  context.shadowBlur = 0;

  context.restore();
}
