const MOVE_SPEED = 220;
const MOVE_ACCELERATION = 1500;
const BRAKE_ACCELERATION = 1900;
const JUMP_SPEED = 700;
const GRAVITY = 1700;
const WORLD_WIDTH = 960;

function approach(value, target, amount) {
  if (value < target) {
    return Math.min(value + amount, target);
  }
  return Math.max(value - amount, target);
}

export function createPlayer(spawn) {
  return {
    x: spawn.x,
    y: spawn.y,
    width: 54,
    height: 80,
    velocityX: 0,
    velocityY: 0,
    grounded: true,
    facing: 1,
    input: {
      down: false,
      left: false,
      right: false,
      up: false,
      action: false,
    },
  };
}

export function updatePlayer(player, inputState, deltaSeconds, platforms) {
  const delta = Math.max(0, Math.min(deltaSeconds, 0.1));
  const wasJumpPressed = player.input.up || player.input.action;
  const isJumpPressed = inputState.up || inputState.action;
  const jumpPressed = isJumpPressed && !wasJumpPressed;
  const direction = Number(inputState.right) - Number(inputState.left);
  const targetVelocityX = direction * MOVE_SPEED;

  player.velocityX = approach(
    player.velocityX,
    targetVelocityX,
    (direction ? MOVE_ACCELERATION : BRAKE_ACCELERATION) * delta,
  );
  if (direction) {
    player.facing = direction;
  }

  const halfWidth = player.width / 2;
  const nextX = Math.max(
    halfWidth,
    Math.min(WORLD_WIDTH - halfWidth, player.x + player.velocityX * delta),
  );
  if (nextX === halfWidth || nextX === WORLD_WIDTH - halfWidth) {
    player.velocityX = 0;
  }

  if (jumpPressed && player.grounded) {
    player.velocityY = -JUMP_SPEED;
    player.grounded = false;
  }

  const hasSupport = platforms.some(
    (platform) =>
      Math.abs(player.y - platform.y) < 0.01 &&
      nextX + halfWidth > platform.x &&
      nextX - halfWidth < platform.x + platform.width,
  );
  if (player.grounded && !hasSupport && !jumpPressed) {
    player.grounded = false;
  }

  const previousY = player.y;
  if (!player.grounded) {
    player.velocityY += GRAVITY * delta;
  }
  const nextY = player.y + player.velocityY * delta;

  player.grounded = false;
  if (player.velocityY >= 0) {
    let landingPlatform = null;
    for (const platform of platforms) {
      const overlapsPlatform =
        nextX + halfWidth > platform.x &&
        nextX - halfWidth < platform.x + platform.width;
      const crossesPlatform =
        previousY <= platform.y && nextY >= platform.y;

      if (
        overlapsPlatform &&
        crossesPlatform &&
        (!landingPlatform || platform.y < landingPlatform.y)
      ) {
        landingPlatform = platform;
      }
    }

    if (landingPlatform) {
      player.y = landingPlatform.y;
      player.velocityY = 0;
      player.grounded = true;
    } else {
      player.y = nextY;
    }
  } else {
    player.y = nextY;
  }

  player.x = nextX;
  player.input = { ...inputState };
}
