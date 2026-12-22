import { createGame, updateGame } from "./src/game.js";
import { GameLoop } from "./src/game-loop.js";
import { KeyboardInput } from "./src/input.js";
import { MenuController } from "./src/menu.js";
import { CanvasRenderer } from "./src/renderer.js";
import { GameUI } from "./src/ui.js";

export function startGame() {
  const canvas = document.querySelector("#game-canvas");
  const menuRoot = document.querySelector("[data-menu-root]");
  const uiRoot = document.querySelector('[data-menu-screen="play"]');
  const game = createGame();
  const input = new KeyboardInput(window);
  const renderer = new CanvasRenderer(canvas);
  const ui = new GameUI(uiRoot);
  renderer.render(game);
  const loop = new GameLoop(
    (deltaSeconds) => updateGame(game, input.snapshot(), deltaSeconds),
    () => {
      renderer.render(game);
      ui.render(game);
    },
  );
  const menu = new MenuController(menuRoot, {
    onPlay: () => {
      input.start();
      loop.start();
    },
    onLeavePlay: () => {
      loop.stop();
      input.stop();
    },
  });

  return () => {
    menu.destroy();
    loop.stop();
    input.stop();
    renderer.destroy();
  };
}

startGame();
