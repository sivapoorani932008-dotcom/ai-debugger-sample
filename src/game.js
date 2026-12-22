import { findNearbyInteractiveObject } from "./collision.js";
import { DEBUG_CHALLENGES } from "./debug-challenges.js";
import { getLevel, LEVELS } from "./levels.js";
import { createPlayer, updatePlayer } from "./player.js";

function createDebuggingState() {
  return {
    active: false,
    challengeIndex: 0,
    solvedChallengeIds: [],
    selectedLineId: null,
    feedback: null,
    complete: false,
  };
}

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
    debugging: createDebuggingState(),
    level,
    levelCount: LEVELS.length,
    player: createPlayer(level.spawn),
  };
}

export function updateGame(game, inputState, deltaSeconds) {
  const interactPressed = inputState.interact && !game.inputState.interact;
  game.elapsedSeconds += Math.max(0, deltaSeconds);
  game.inputState = { ...inputState };
  if (game.debugging.active) {
    game.player.velocityX = 0;
  } else {
    updatePlayer(game.player, game.inputState, deltaSeconds, game.level);
  }
  game.nearbyInteractiveObject = findNearbyInteractiveObject(
    game.player,
    game.level.objects,
  );

  if (interactPressed && game.nearbyInteractiveObject) {
    game.debugging.active = true;
    game.interactionFeedback = {
      message: `DEBUG SESSION STARTED: ${game.nearbyInteractiveObject.label}`,
      expiresAt: game.elapsedSeconds + 2,
    };
  } else if (
    game.interactionFeedback &&
    game.elapsedSeconds >= game.interactionFeedback.expiresAt
  ) {
    game.interactionFeedback = null;
  }
}

export function chooseDebugLine(game, lineId) {
  const debugging = game.debugging;
  if (
    !debugging.active ||
    debugging.complete ||
    debugging.feedback?.type === "correct"
  ) {
    return;
  }

  const challenge = DEBUG_CHALLENGES[debugging.challengeIndex];
  const line = challenge.lines.find((candidate) => candidate.id === lineId);
  if (!line) {
    throw new RangeError(`Unknown code line: ${lineId}.`);
  }

  debugging.selectedLineId = lineId;
  if (lineId === challenge.faultyLineId) {
    if (!debugging.solvedChallengeIds.includes(challenge.id)) {
      debugging.solvedChallengeIds.push(challenge.id);
    }
    debugging.feedback = {
      type: "correct",
      message: challenge.explanation,
      correction: challenge.correction,
    };
  } else {
    debugging.feedback = {
      type: "incorrect",
      message:
        "Not quite. Check when this condition lets the robot act, then try again.",
      correction: "",
    };
  }
}

export function advanceDebugging(game) {
  const debugging = game.debugging;
  if (!debugging.active || debugging.feedback?.type !== "correct") {
    return;
  }

  if (debugging.challengeIndex === DEBUG_CHALLENGES.length - 1) {
    debugging.complete = true;
    debugging.feedback = null;
    debugging.selectedLineId = null;
    return;
  }

  debugging.challengeIndex += 1;
  debugging.selectedLineId = null;
  debugging.feedback = null;
}

export function replayDebugging(game) {
  if (game.debugging.active && game.debugging.complete) {
    game.debugging = createDebuggingState();
    game.debugging.active = true;
  }
}

export function closeDebugging(game) {
  game.debugging.active = false;
  game.player.velocityX = 0;
}
