import {
  resolveHorizontalCollision,
  resolveVerticalCollision,
} from "./collision.js";

const MOVE_SPEED = 220;
const MOVE_ACCELERATION = 1500;
const BRAKE_ACCELERATION = 1900;
const JUMP_SPEED = 700;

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
    collisionFeedback: "",
    collisionTimer: 0,
    input: {
      down: false,
      left: false,
      right: false,
      up: false,
      action: false,
    },
  };
}

export function updatePlayer(player, inputState, deltaSeconds, level) {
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

  if (jumpPressed && player.grounded) {
    player.velocityY = -JUMP_SPEED;
    player.grounded = false;
  }

  player.collisionTimer = Math.max(0, player.collisionTimer - delta);
  if (player.collisionTimer === 0) {
    player.collisionFeedback = "";
  }

  resolveHorizontalCollision(player, delta, level);
  resolveVerticalCollision(player, delta, level);
  player.input = { ...inputState };
}
