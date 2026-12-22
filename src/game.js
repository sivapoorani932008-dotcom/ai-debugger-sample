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
    },
    level,
    levelCount: LEVELS.length,
    player: createPlayer(level.spawn),
  };
}

export function updateGame(game, inputState, deltaSeconds) {
  game.elapsedSeconds += Math.max(0, deltaSeconds);
  game.inputState = { ...inputState };
  updatePlayer(game.player, game.inputState, deltaSeconds, game.level.platforms);
}
