const DESIGN_WIDTH = 960;
const DESIGN_HEIGHT = 540;

const LEVEL_PALETTES = [
  { accent: "#4df4dc", glow: "rgba(31, 212, 197, 0.13)", signal: "#9affef" },
  { accent: "#69dfff", glow: "rgba(44, 161, 224, 0.14)", signal: "#a9f1ff" },
  { accent: "#68ffd0", glow: "rgba(33, 203, 160, 0.14)", signal: "#b1ffe5" },
];

function roundedRect(context, x, y, width, height, radius) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function drawCircuit(context, x, y, direction, accent, time, index) {
  const horizontal = 38 + ((index * 23) % 46);
  const vertical = 18 + ((index * 17) % 32);
  const sign = direction;
  const pulse = (time * 0.2 + index * 0.19) % 1;
  const totalLength = horizontal + vertical + horizontal;
  const pulseDistance = pulse * totalLength;

  context.beginPath();
  context.moveTo(x, y);
  context.lineTo(x + sign * horizontal, y);
  context.lineTo(x + sign * horizontal, y + vertical);
  context.lineTo(x + sign * (horizontal * 2), y + vertical);
  context.strokeStyle = "rgba(76, 158, 168, 0.22)";
  context.lineWidth = 1;
  context.stroke();

  let pulseX = x;
  let pulseY = y;
  if (pulseDistance < horizontal) {
    pulseX += sign * pulseDistance;
  } else if (pulseDistance < horizontal + vertical) {
    pulseX += sign * horizontal;
    pulseY += pulseDistance - horizontal;
  } else {
    pulseX += sign * horizontal + sign * (pulseDistance - horizontal - vertical);
    pulseY += vertical;
  }

  context.beginPath();
  context.arc(pulseX, pulseY, 1.8, 0, Math.PI * 2);
  context.fillStyle = accent;
  context.shadowColor = accent;
  context.shadowBlur = 8;
  context.fill();
  context.shadowBlur = 0;
}

function drawScreen(context, { x, y, width, height, label, time, accent, signal }) {
  roundedRect(context, x, y, width, height, 7);
  context.fillStyle = "#101f2a";
  context.fill();
  context.strokeStyle = "rgba(123, 188, 195, 0.35)";
  context.lineWidth = 1.5;
  context.stroke();

  roundedRect(context, x + 7, y + 7, width - 14, height - 19, 3);
  context.fillStyle = "#07141e";
  context.fill();
  context.save();
  context.clip();

  context.fillStyle = "rgba(77, 244, 220, 0.035)";
  context.fillRect(x + 7, y + 7, width - 14, height - 19);

  const headerY = y + 18;
  context.fillStyle = accent;
  context.fillRect(x + 15, headerY, Math.max(26, width * 0.19), 2);
  context.font = "7px monospace";
  context.fillStyle = "rgba(180, 218, 223, 0.68)";
  context.fillText(label, x + 18 + width * 0.2, headerY + 3);

  const graphLeft = x + 16;
  const graphTop = y + 35;
  const graphWidth = width - 32;
  const graphHeight = height - 66;
  context.strokeStyle = "rgba(98, 167, 174, 0.13)";
  context.lineWidth = 0.7;
  for (let column = 1; column < 5; column++) {
    const gridX = graphLeft + (graphWidth * column) / 5;
    context.beginPath();
    context.moveTo(gridX, graphTop);
    context.lineTo(gridX, graphTop + graphHeight);
    context.stroke();
  }
  for (let row = 1; row < 3; row++) {
    const gridY = graphTop + (graphHeight * row) / 3;
    context.beginPath();
    context.moveTo(graphLeft, gridY);
    context.lineTo(graphLeft + graphWidth, gridY);
    context.stroke();
  }

  context.beginPath();
  for (let point = 0; point <= 40; point++) {
    const progress = point / 40;
    const wave =
      Math.sin(progress * Math.PI * 8 + time * 1.1) * 0.17 +
      Math.sin(progress * Math.PI * 15 - time * 0.58) * 0.07;
    const pointX = graphLeft + progress * graphWidth;
    const pointY = graphTop + graphHeight * (0.53 + wave);
    if (point === 0) {
      context.moveTo(pointX, pointY);
    } else {
      context.lineTo(pointX, pointY);
    }
  }
  context.strokeStyle = signal;
  context.lineWidth = 1.1;
  context.shadowColor = accent;
  context.shadowBlur = 5;
  context.stroke();
  context.shadowBlur = 0;

  const scanY =
    graphTop + ((time * 11 + (x % 79)) % Math.max(1, graphHeight));
  context.fillStyle = "rgba(77, 244, 220, 0.075)";
  context.fillRect(graphLeft, scanY, graphWidth, 2);

  context.fillStyle = "rgba(161, 194, 201, 0.62)";
  context.font = "6px monospace";
  context.fillText("SYS 04  /  LINK ACTIVE", x + 16, y + height - 17);
  context.restore();

  context.fillStyle = "#263b47";
  context.fillRect(x + width * 0.45, y + height - 11, width * 0.1, 5);
  context.fillStyle = "#162833";
  context.fillRect(x + width * 0.34, y + height - 6, width * 0.32, 3);
}

function drawConsole(context, x, y, width, accent, mirrored = false) {
  context.beginPath();
  context.moveTo(x, y + 24);
  context.lineTo(x + 22, y);
  context.lineTo(x + width - 18, y);
  context.lineTo(x + width, y + 25);
  context.lineTo(x + width - 14, y + 75);
  context.lineTo(x + 16, y + 75);
  context.closePath();
  context.fillStyle = "#111f2a";
  context.fill();
  context.strokeStyle = "rgba(119, 170, 182, 0.3)";
  context.lineWidth = 1.4;
  context.stroke();

  context.beginPath();
  context.moveTo(x + 12, y + 25);
  context.lineTo(x + width - 12, y + 25);
  context.strokeStyle = accent;
  context.globalAlpha = 0.45;
  context.stroke();
  context.globalAlpha = 1;

  for (let key = 0; key < 6; key++) {
    const keyX = mirrored
      ? x + width - 29 - key * 17
      : x + 27 + key * 17;
    roundedRect(context, keyX, y + 38 + (key % 2) * 3, 10, 7, 1);
    context.fillStyle = key % 3 === 0 ? accent : "#243a46";
    context.globalAlpha = key % 3 === 0 ? 0.66 : 1;
    context.fill();
  }
  context.globalAlpha = 1;
  context.fillStyle = "#08131d";
  context.fillRect(x + 24, y + 63, width - 48, 3);
}

function drawDataLabDetails(context, time, accent) {
  for (let lane = 0; lane < 12; lane++) {
    const x = 302 + lane * 31;
    const pulse = (time * 2.4 + lane * 0.37) % 1;
    const barHeight = 12 + ((lane * 17 + Math.floor(time * 4)) % 43);
    const top = 274 - barHeight;

    context.fillStyle = "rgba(10, 30, 42, 0.84)";
    context.fillRect(x, 198, 20, 76);
    context.fillStyle = "rgba(95, 197, 226, 0.12)";
    context.fillRect(x + 3, 202, 14, 68);
    context.fillStyle = "rgba(105, 223, 255, 0.15)";
    context.fillRect(x + 6, top, 8, barHeight);
    context.fillStyle = accent;
    context.globalAlpha = 0.35 + pulse * 0.45;
    context.fillRect(x + 6, 274 - pulse * 68, 8, 2);
    context.globalAlpha = 1;
    context.strokeStyle = "rgba(105, 223, 255, 0.22)";
    context.strokeRect(x, 198, 20, 76);
  }

  context.strokeStyle = "rgba(105, 223, 255, 0.35)";
  context.lineWidth = 1;
  for (let branch = 0; branch < 4; branch++) {
    const x = 326 + branch * 101;
    const y = 193 + branch % 2 * 5;
    context.beginPath();
    context.moveTo(x, y);
    context.lineTo(x, y + 11);
    context.lineTo(x + 35, y + 11);
    context.stroke();
    context.fillStyle = accent;
    context.fillRect(x + 32, y + 8, 5, 5);
  }
}

function drawPlatforms(context, platforms, accent, time) {
  for (const platform of platforms) {
    if (platform.y >= 414) {
      continue;
    }

    const height = 10;
    if (platform.type === "electronic") {
      const active = platform.active !== false;
      const signalAlpha = active ? 0.55 + Math.sin(time * 4) * 0.18 : 0.24;
      roundedRect(
        context,
        platform.x,
        platform.y,
        platform.width,
        height + 6,
        3,
      );
      context.fillStyle = active ? "#102a37" : "#101c25";
      context.fill();
      context.strokeStyle = active ? accent : "#40515c";
      context.globalAlpha = active ? 0.9 : 0.65;
      context.lineWidth = 1.2;
      context.stroke();
      context.globalAlpha = 1;

      context.fillStyle = active ? accent : "#6b7880";
      context.globalAlpha = signalAlpha;
      context.fillRect(platform.x + 7, platform.y + 2, platform.width - 14, 2);
      for (let segment = 0; segment < 5; segment++) {
        const segmentX =
          platform.x + 10 + segment * ((platform.width - 25) / 5);
        context.fillRect(segmentX, platform.y + 6, 9, 2);
      }
      context.globalAlpha = 1;
      context.fillStyle = "#07131c";
      context.fillRect(platform.x + 7, platform.y + height, 12, 4);
      context.fillRect(
        platform.x + platform.width - 19,
        platform.y + height,
        12,
        4,
      );
      continue;
    }

    context.beginPath();
    context.moveTo(platform.x + 5, platform.y + height);
    context.lineTo(platform.x + platform.width - 5, platform.y + height);
    context.lineTo(platform.x + platform.width, platform.y + height + 6);
    context.lineTo(platform.x, platform.y + height + 6);
    context.closePath();
    context.fillStyle = "#08131d";
    context.fill();

    context.fillStyle = "#1a303c";
    context.fillRect(platform.x, platform.y + 2, platform.width, height - 2);
    context.fillStyle = "#29414d";
    context.fillRect(platform.x, platform.y, platform.width, 2);
    context.fillStyle = accent;
    context.globalAlpha = 0.78;
    context.fillRect(platform.x + 5, platform.y, platform.width - 10, 1);
    context.globalAlpha = 1;
    context.fillStyle = "rgba(77, 244, 220, 0.46)";
    context.fillRect(platform.x + 12, platform.y + 5, 20, 1);
    context.fillRect(
      platform.x + platform.width - 27,
      platform.y + 5,
      15,
      1,
    );
  }
}

function drawEnvironmentSwitch(context, object, accent, time) {
  const active = object.active;
  const repaired = object.repaired === true;
  const stateColor = !repaired ? "#ffb36b" : active ? accent : "#81929a";
  const centerX = object.x + object.width / 2;
  const trackTop = object.y + 19;

  roundedRect(
    context,
    object.x,
    object.y,
    object.width,
    object.height,
    5,
  );
  context.fillStyle = "#10232e";
  context.fill();
  context.strokeStyle = stateColor;
  context.shadowColor = stateColor;
  context.shadowBlur = !repaired ? 5 + Math.sin(time * 4) * 2 : active ? 5 : 0;
  context.lineWidth = 1.4;
  context.stroke();
  context.shadowBlur = 0;

  context.fillStyle = stateColor;
  context.globalAlpha =
    !repaired || active ? 0.65 + Math.sin(time * 3) * 0.2 : 0.48;
  context.beginPath();
  context.arc(centerX, object.y + 9, 2.5, 0, Math.PI * 2);
  context.fill();
  context.globalAlpha = 1;

  roundedRect(context, object.x + 10, trackTop, object.width - 20, 21, 5);
  context.fillStyle = "#07131c";
  context.fill();
  context.strokeStyle = "rgba(107, 157, 170, 0.35)";
  context.stroke();

  context.save();
  context.translate(centerX, trackTop + 10);
  context.rotate(active ? -0.5 : 0.5);
  context.strokeStyle = stateColor;
  context.lineWidth = 3;
  context.beginPath();
  context.moveTo(0, 5);
  context.lineTo(0, -5);
  context.stroke();
  context.fillStyle = active ? "#c4fff3" : stateColor;
  context.beginPath();
  context.arc(0, -5, 3, 0, Math.PI * 2);
  context.fill();
  context.restore();

  context.fillStyle = stateColor;
  context.font = "5px monospace";
  context.textAlign = "center";
  context.fillText(
    !repaired ? "FAULT" : active ? "ONLINE" : "STANDBY",
    centerX,
    object.y + 48,
  );
  context.textAlign = "start";
}

function drawVaultDoor(context, object, accent) {
  const { x, y, width, height, unlocked } = object;
  if (unlocked) {
    context.save();
    context.globalAlpha = 0.45;
    context.strokeStyle = accent;
    context.setLineDash([5, 4]);
    context.strokeRect(x, y, width, height);
    context.setLineDash([]);
    context.fillStyle = accent;
    context.fillRect(x - 6, y + 6, 4, height - 12);
    context.fillRect(x + width + 2, y + 6, 4, height - 12);
    context.restore();
    return;
  }

  roundedRect(context, x, y, width, height, 4);
  context.fillStyle = "#172a35";
  context.fill();
  context.strokeStyle = "rgba(112, 190, 211, 0.78)";
  context.lineWidth = 1.4;
  context.stroke();
  context.fillStyle = "#203a48";
  context.fillRect(x + 5, y + 6, width - 10, height - 12);
  context.strokeStyle = "rgba(119, 190, 209, 0.34)";
  context.strokeRect(x + 8, y + 9, width - 16, height - 18);

  const lockX = x + width / 2;
  const lockY = y + height / 2;
  context.fillStyle = "#ffb36b";
  context.beginPath();
  context.arc(lockX, y + 10, 2, 0, Math.PI * 2);
  context.fill();
  context.strokeStyle = "#92a9b3";
  context.lineWidth = 1.5;
  context.beginPath();
  context.arc(lockX, lockY - 2, 5, Math.PI, 0);
  context.stroke();
  roundedRect(context, lockX - 6, lockY - 2, 12, 10, 2);
  context.fillStyle = "#557280";
  context.fill();
  context.fillStyle = "#d4e5e9";
  context.beginPath();
  context.arc(lockX, lockY + 2, 1, 0, Math.PI * 2);
  context.fill();
}

function drawCoreControlRoomDetails(context, time, accent) {
  const coreX = 480;
  const coreY = 185;

  // Vertical power conduits flanking the central core
  for (const offset of [-185, -135, 135, 185]) {
    const x = coreX + offset;
    context.fillStyle = "#0e222b";
    context.fillRect(x - 6, 58, 12, 356);
    context.fillStyle = accent;
    context.globalAlpha = 0.18 + Math.sin(time * 2.2 + offset) * 0.08;
    context.fillRect(x - 2, 62, 4, 348);
    context.globalAlpha = 1;
    const pulseY = 62 + ((time * 90 + Math.abs(offset) * 2) % 344);
    context.fillStyle = accent;
    context.fillRect(x - 3, pulseY, 6, 8);
  }

  // Pulsing hexagonal AI core halo
  for (let ring = 0; ring < 3; ring++) {
    const radius = 34 + ring * 18 + Math.sin(time * 1.8 - ring) * 3;
    context.beginPath();
    context.arc(coreX, coreY, radius, 0, Math.PI * 2);
    context.strokeStyle = accent;
    context.globalAlpha = 0.16 - ring * 0.04;
    context.lineWidth = 1.4;
    context.stroke();
  }
  context.globalAlpha = 1;
}

function drawControlPanel(context, object, accent, time) {
  const stateColor = object.active ? accent : "#ffb36b";
  roundedRect(context, object.x, object.y, object.width, object.height, 4);
  context.fillStyle = "#0f232c";
  context.fill();
  context.strokeStyle = stateColor;
  context.lineWidth = 1.3;
  context.stroke();

  roundedRect(context, object.x + 5, object.y + 6, object.width - 10, 20, 2);
  context.fillStyle = "#06131a";
  context.fill();
  context.fillStyle = stateColor;
  context.globalAlpha = 0.55 + Math.sin(time * 3.5) * 0.2;
  context.fillRect(object.x + 9, object.y + 11, object.width - 18, 3);
  context.fillRect(object.x + 9, object.y + 17, (object.width - 18) * 0.65, 3);
  context.globalAlpha = 1;

  for (let index = 0; index < 3; index++) {
    context.beginPath();
    context.arc(
      object.x + 11 + index * 11,
      object.y + 37,
      2.3,
      0,
      Math.PI * 2,
    );
    context.fillStyle = index === 0 || object.active ? stateColor : "#36505b";
    context.fill();
  }
}

function drawMovingObstacle(context, object, time) {
  const pulse = 0.72 + Math.sin(time * 6) * 0.22;
  roundedRect(context, object.x, object.y, object.width, object.height, 5);
  context.fillStyle = "#2b161c";
  context.fill();
  context.strokeStyle = "#ff6b6b";
  context.shadowColor = "#ff4d4d";
  context.shadowBlur = 7;
  context.lineWidth = 1.4;
  context.stroke();
  context.shadowBlur = 0;

  context.fillStyle = "#ff7a7a";
  context.globalAlpha = pulse;
  context.fillRect(object.x + 6, object.y + 8, object.width - 12, 6);
  context.globalAlpha = 1;
}

function drawInteractiveObjects(context, objects, accent, time) {
  for (const object of objects) {
    if (object.kind === "moving-obstacle") {
      drawMovingObstacle(context, object, time);
      continue;
    }
    if (!object.interactive) {
      continue;
    }
    if (object.kind === "control-panel") {
      drawControlPanel(context, object, accent, time);
      continue;
    }

    if (object.kind === "environment-switch") {
      drawEnvironmentSwitch(context, object, accent, time);
      continue;
    }
    if (object.kind === "locked-door") {
      drawVaultDoor(context, object, accent);
      continue;
    }

    roundedRect(
      context,
      object.x,
      object.y,
      object.width,
      object.height,
      5,
    );
    context.fillStyle = "#132630";
    context.fill();
    context.strokeStyle = "rgba(120, 177, 187, 0.62)";
    context.lineWidth = 1.2;
    context.stroke();

    roundedRect(
      context,
      object.x + 5,
      object.y + 6,
      object.width - 10,
      25,
      3,
    );
    context.fillStyle = "#07151e";
    context.fill();
    context.fillStyle = "rgba(77, 244, 220, 0.18)";
    context.fillRect(object.x + 8, object.y + 9, object.width - 16, 19);
    context.strokeStyle = accent;
    context.globalAlpha = 0.7;
    context.beginPath();
    context.moveTo(object.x + 9, object.y + 20);
    context.lineTo(object.x + 16, object.y + 14 + Math.sin(time * 2) * 2);
    context.lineTo(object.x + 21, object.y + 23);
    context.lineTo(object.x + object.width - 9, object.y + 13);
    context.stroke();
    context.globalAlpha = 1;

    context.fillStyle = "#344d58";
    context.fillRect(object.x + 9, object.y + 37, object.width - 18, 2);
    context.fillStyle = accent;
    context.globalAlpha = 0.65 + Math.sin(time * 2.4) * 0.2;
    context.fillRect(object.x + 9, object.y + 37, 7, 2);
    context.globalAlpha = 1;
    context.fillStyle = "#8198a2";
    context.beginPath();
    context.arc(object.x + object.width / 2, object.y + 49, 2, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#263c48";
    context.fillRect(object.x + 6, object.y + object.height - 5, object.width - 12, 4);
  }
}

export function drawLabBackground(
  context,
  width,
  height,
  elapsedSeconds = 0,
  levelIndex = 0,
  platforms = [],
  objects = [],
) {
  const time = Math.max(0, elapsedSeconds);
  const paletteIndex =
    ((levelIndex % LEVEL_PALETTES.length) + LEVEL_PALETTES.length) %
    LEVEL_PALETTES.length;
  const palette = LEVEL_PALETTES[paletteIndex];

  context.save();
  context.scale(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);

  const wall = context.createLinearGradient(0, 0, 0, DESIGN_HEIGHT);
  wall.addColorStop(0, "#0b1722");
  wall.addColorStop(0.61, "#10232e");
  wall.addColorStop(1, "#07111b");
  context.fillStyle = wall;
  context.fillRect(0, 0, DESIGN_WIDTH, DESIGN_HEIGHT);

  const roomGlow = context.createRadialGradient(480, 200, 30, 480, 220, 520);
  roomGlow.addColorStop(0, palette.glow);
  roomGlow.addColorStop(1, "rgba(4, 10, 17, 0)");
  context.fillStyle = roomGlow;
  context.fillRect(0, 0, DESIGN_WIDTH, DESIGN_HEIGHT);

  context.strokeStyle = "rgba(91, 157, 170, 0.065)";
  context.lineWidth = 1;
  for (let x = 20; x < DESIGN_WIDTH; x += 32) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, 414);
    context.stroke();
  }
  for (let y = 18; y < 414; y += 32) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(DESIGN_WIDTH, y);
    context.stroke();
  }

  context.fillStyle = "rgba(101, 174, 184, 0.1)";
  context.fillRect(0, 58, DESIGN_WIDTH, 2);
  context.fillRect(0, 410, DESIGN_WIDTH, 3);
  for (let x = 0; x < DESIGN_WIDTH; x += 160) {
    context.fillStyle = "#172b36";
    context.fillRect(x + 22, 0, 3, 60);
    context.fillStyle = "rgba(77, 244, 220, 0.31)";
    context.fillRect(x + 22, 55, 22, 2);
  }

  for (let index = 0; index < 5; index++) {
    drawCircuit(context, 16, 104 + index * 53, 1, palette.accent, time, index);
    drawCircuit(
      context,
      DESIGN_WIDTH - 16,
      120 + index * 49,
      -1,
      palette.accent,
      time,
      index + 7,
    );
  }

  drawScreen(context, {
    x: 54,
    y: 82,
    width: 218,
    height: 157,
    label: "NEURAL / TRACE",
    time,
    accent: palette.accent,
    signal: palette.signal,
  });
  drawScreen(context, {
    x: 688,
    y: 82,
    width: 218,
    height: 157,
    label: "SYSTEM / MONITOR",
    time: time + 1.4,
    accent: palette.accent,
    signal: palette.signal,
  });

  if (levelIndex === 1) {
    drawDataLabDetails(context, time, palette.accent);
  } else if (levelIndex === 2) {
    drawCoreControlRoomDetails(context, time, palette.accent);
  }

  roundedRect(context, 353, 69, 254, 118, 8);
  context.fillStyle = "#101f2b";
  context.fill();
  context.strokeStyle = "rgba(129, 188, 195, 0.34)";
  context.lineWidth = 1.5;
  context.stroke();
  roundedRect(context, 363, 79, 234, 93, 4);
  context.fillStyle = "#06131d";
  context.fill();
  context.save();
  context.clip();

  const centralGlow = context.createRadialGradient(480, 124, 4, 480, 124, 120);
  centralGlow.addColorStop(0, palette.glow);
  centralGlow.addColorStop(1, "rgba(5, 16, 24, 0)");
  context.fillStyle = centralGlow;
  context.fillRect(363, 79, 234, 93);

  for (let ring = 0; ring < 4; ring++) {
    context.beginPath();
    context.arc(480, 125, 18 + ring * 14, 0, Math.PI * 2);
    context.strokeStyle = `rgba(77, 244, 220, ${0.19 - ring * 0.035})`;
    context.lineWidth = 1;
    context.stroke();
  }
  const orbitAngle = time * 0.32;
  const orbitX = 480 + Math.cos(orbitAngle) * 48;
  const orbitY = 125 + Math.sin(orbitAngle) * 31;
  context.beginPath();
  context.arc(orbitX, orbitY, 3, 0, Math.PI * 2);
  context.fillStyle = palette.signal;
  context.shadowColor = palette.accent;
  context.shadowBlur = 9;
  context.fill();
  context.shadowBlur = 0;
  context.restore();

  drawConsole(context, 22, 286, 263, palette.accent);
  drawConsole(context, 675, 286, 263, palette.accent, true);

  for (let light = 0; light < 8; light++) {
    const lightX = 62 + light * 120;
    const isLit = Math.sin(time * 1.7 + light * 1.8) > -0.25;
    context.beginPath();
    context.arc(lightX, 272, 2, 0, Math.PI * 2);
    context.fillStyle = isLit ? palette.accent : "#36505b";
    context.globalAlpha = isLit ? 0.8 : 0.5;
    context.fill();
  }
  context.globalAlpha = 1;

  const floor = context.createLinearGradient(0, 405, 0, DESIGN_HEIGHT);
  floor.addColorStop(0, "#14232e");
  floor.addColorStop(0.12, "#0d1924");
  floor.addColorStop(1, "#050b12");
  context.fillStyle = floor;
  context.beginPath();
  context.moveTo(0, 414);
  context.lineTo(DESIGN_WIDTH, 414);
  context.lineTo(DESIGN_WIDTH, DESIGN_HEIGHT);
  context.lineTo(0, DESIGN_HEIGHT);
  context.closePath();
  context.fill();

  drawPlatforms(context, platforms, palette.accent, time);
  drawInteractiveObjects(context, objects, palette.accent, time);

  context.strokeStyle = "rgba(86, 151, 164, 0.19)";
  context.lineWidth = 1;
  for (let x = -80; x <= DESIGN_WIDTH + 80; x += 96) {
    context.beginPath();
    context.moveTo(480, 414);
    context.lineTo(x, DESIGN_HEIGHT);
    context.stroke();
  }
  for (let y = 448; y < DESIGN_HEIGHT; y += 28) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(DESIGN_WIDTH, y);
    context.stroke();
  }

  context.fillStyle = "#162b36";
  context.fillRect(0, 414, DESIGN_WIDTH, 8);
  context.fillStyle = palette.accent;
  context.globalAlpha = 0.52;
  context.fillRect(0, 414, DESIGN_WIDTH, 1);
  context.globalAlpha = 1;

  for (let platform = 0; platform < 7; platform++) {
    const platformX = 52 + platform * 124;
    context.fillStyle = "#142630";
    context.fillRect(platformX, 457, 104, 22);
    context.fillStyle = "rgba(117, 171, 181, 0.24)";
    context.fillRect(platformX, 457, 104, 1);
    context.fillStyle = palette.accent;
    context.globalAlpha = 0.44;
    context.fillRect(platformX + 15, 463, 33, 2);
    context.fillRect(platformX + 15, 470, 15, 1);
    context.globalAlpha = 1;
  }

  context.fillStyle = "rgba(4, 8, 14, 0.56)";
  context.fillRect(0, 491, DESIGN_WIDTH, 49);
  const scanlineY = 430 + ((time * 17) % 100);
  context.fillStyle = "rgba(77, 244, 220, 0.035)";
  context.fillRect(0, scanlineY, DESIGN_WIDTH, 2);

  context.restore();
}
