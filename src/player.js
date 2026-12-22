export function createPlayer(spawn) {
  return {
    x: spawn.x,
    y: spawn.y,
    width: 54,
    height: 80,
    input: {
      down: false,
      left: false,
      right: false,
      up: false,
      action: false,
    },
  };
}

export function updatePlayer(player, inputState) {
  player.input = { ...inputState };
}
