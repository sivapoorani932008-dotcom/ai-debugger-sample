import { createGame, updateGame } from "./src/game.js";
import { GameLoop } from "./src/game-loop.js";
import { KeyboardInput } from "./src/input.js";
import { CanvasRenderer } from "./src/renderer.js";
import { GameUI } from "./src/ui.js";

export function startGame() {
  const canvas = document.querySelector("#game-canvas");
  const uiRoot = document.querySelector("[data-game-ui]");
  const game = createGame();
  const input = new KeyboardInput(window);
  const renderer = new CanvasRenderer(canvas);
  const ui = new GameUI(uiRoot);
  const loop = new GameLoop(
    (deltaSeconds) => updateGame(game, input.snapshot(), deltaSeconds),
    () => {
      renderer.render(game);
      ui.render(game);
    },
  );

  input.start();
  loop.start();

  return () => {
    loop.stop();
    input.stop();
    renderer.destroy();
  };
}

startGame();
