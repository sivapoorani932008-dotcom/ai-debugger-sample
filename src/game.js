import { findNearbyInteractiveObject } from "./collision.js";
import { getLevel, LEVELS } from "./levels.js";
import { createPlayer, updatePlayer } from "./player.js";

export function createGame() {
  const level = getLevel(0);

  return {
    currentLevelIndex: 0,
    elapsedSeconds: 0,
    inputState: {
      down: false,
      left: false,
      right: false,
      up: false,
      action: false,
      interact: false,
    },
    nearbyInteractiveObject: null,
    interactionFeedback: null,
    level,
    levelCount: LEVELS.length,
    player: createPlayer(level.spawn),
  };
}

export function updateGame(game, inputState, deltaSeconds) {
  const interactPressed = inputState.interact && !game.inputState.interact;
  game.elapsedSeconds += Math.max(0, deltaSeconds);
  game.inputState = { ...inputState };
  updatePlayer(game.player, game.inputState, deltaSeconds, game.level);
  game.nearbyInteractiveObject = findNearbyInteractiveObject(
    game.player,
    game.level.objects,
  );

  if (interactPressed && game.nearbyInteractiveObject) {
    game.interactionFeedback = {
      message: `LINK ESTABLISHED: ${game.nearbyInteractiveObject.label}`,
      expiresAt: game.elapsedSeconds + 2,
    };
  } else if (
    game.interactionFeedback &&
    game.elapsedSeconds >= game.interactionFeedback.expiresAt
  ) {
    game.interactionFeedback = null;
  }
}
