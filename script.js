import {
  advanceDebugging,
  chooseDebugLine,
  closeDebugging,
  continueLevel,
  continueToLevel3,
  createGame,
  replayDebugging,
  restartCurrentLevel,
  retryLevel2,
  returnToLevelComplete,
  startLevel,
  togglePause,
  updateGame,
} from "./src/game.js";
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
  const ui = new GameUI(uiRoot, {
    onAnswer: (lineId) => chooseDebugLine(game, lineId),
    onAdvance: () => advanceDebugging(game),
    onReplay: () => replayDebugging(game),
    onClose: () => closeDebugging(game),
    onStartLevel: () => startLevel(game),
    onContinue: () => continueLevel(game),
    onRetryEnvironment: () => retryLevel2(game),
    onContinueLevel3: () => continueToLevel3(game),
    onTogglePause: () => togglePause(game),
    onRestartLevel: () => restartCurrentLevel(game),
    onReturnToCompletion: () => returnToLevelComplete(game),
  });
  renderer.render(game);
  const loop = new GameLoop(
    (deltaSeconds) => updateGame(game, input.snapshot(), deltaSeconds),
    () => {
      renderer.render(game);
      ui.render(game);
    },
  );
  loop.start();

  const menu = new MenuController(menuRoot, {
    onPlay: () => {
      input.start();
    },
    onLeavePlay: () => {
      input.stop();
    },
  });

  return () => {
    menu.destroy();
    ui.destroy();
    loop.stop();
    input.stop();
    renderer.destroy();
  };
}

startGame();
