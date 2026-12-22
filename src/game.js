import { findNearbyInteractiveObject } from "./collision.js";
import { DEBUG_CHALLENGES } from "./debug-challenges.js";
import { getLevel, LEVELS } from "./levels.js";
import { createPlayer, updatePlayer } from "./player.js";

const POINTS_PER_CHALLENGE = 100;

function createDebuggingState() {
  return {
    active: false,
    challengeIndex: 0,
    solvedChallengeIds: [],
    selectedLineId: null,
    feedback: null,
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
    checkpointMessage: null,
    levelStarted: false,
    levelComplete: false,
    nextLevelPreview: false,
    score: 0,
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
  if (
    game.checkpointMessage &&
    game.elapsedSeconds >= game.checkpointMessageExpiresAt
  ) {
    game.checkpointMessage = null;
  }
  if (!game.levelStarted || game.levelComplete || game.debugging.active) {
    game.player.velocityX = 0;
  } else {
    updatePlayer(game.player, game.inputState, deltaSeconds, game.level);
  }
  game.nearbyInteractiveObject =
    game.levelStarted && !game.levelComplete
      ? findNearbyInteractiveObject(game.player, game.level.objects)
      : null;

  if (
    interactPressed &&
    !game.debugging.active &&
    game.nearbyInteractiveObject
  ) {
    game.debugging.active = true;
    game.checkpointMessage = null;
    game.interactionFeedback = {
      message: `DEBUG SESSION OPENED: ${game.nearbyInteractiveObject.label}`,
      expiresAt: game.elapsedSeconds + 2,
    };
  } else if (
    game.interactionFeedback &&
    game.elapsedSeconds >= game.interactionFeedback.expiresAt
  ) {
    game.interactionFeedback = null;
  }
}

export function startLevel(game) {
  if (game.levelStarted) {
    return;
  }

  game.levelStarted = true;
  game.player = createPlayer(game.level.spawn);
  game.checkpointMessage = null;
}

export function chooseDebugLine(game, lineId) {
  const debugging = game.debugging;
  if (
    !debugging.active ||
    game.levelComplete ||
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
      game.score += POINTS_PER_CHALLENGE;
    }
    debugging.feedback = {
      type: "correct",
      message: challenge.explanation,
      correction: challenge.correction,
      pointsEarned: POINTS_PER_CHALLENGE,
    };
  } else {
    debugging.feedback = {
      type: "incorrect",
      message: `Not quite. Hint: ${challenge.hint}`,
      correction: "",
    };
  }
}

export function advanceDebugging(game) {
  const debugging = game.debugging;
  if (
    !debugging.active ||
    debugging.feedback?.type !== "correct" ||
    game.levelComplete
  ) {
    return;
  }

  if (debugging.challengeIndex === DEBUG_CHALLENGES.length - 1) {
    debugging.active = false;
    game.levelComplete = true;
    return;
  }

  debugging.challengeIndex += 1;
  debugging.selectedLineId = null;
  debugging.feedback = null;
  debugging.active = false;
  game.checkpointMessage = `CHECKPOINT ${debugging.solvedChallengeIds.length} OF ${DEBUG_CHALLENGES.length} SAVED`;
  game.checkpointMessageExpiresAt = game.elapsedSeconds + 4;
}

export function replayDebugging(game) {
  if (game.levelComplete) {
    game.debugging = createDebuggingState();
    game.player = createPlayer(game.level.spawn);
    game.levelComplete = false;
    game.nextLevelPreview = false;
    game.score = 0;
    game.levelStarted = true;
    game.checkpointMessage = null;
    game.checkpointMessageExpiresAt = 0;
    game.interactionFeedback = null;
  }
}

export function continueLevel(game) {
  if (game.levelComplete) {
    game.nextLevelPreview = true;
  }
}

export function returnToLevelComplete(game) {
  game.nextLevelPreview = false;
}

export function closeDebugging(game) {
  game.debugging.active = false;
  game.player.velocityX = 0;
  if (game.debugging.feedback?.type === "correct") {
    game.checkpointMessage =
      `CHECKPOINT ${game.debugging.solvedChallengeIds.length} OF ${DEBUG_CHALLENGES.length} SAVED`;
    game.checkpointMessageExpiresAt = game.elapsedSeconds + 4;
  }
}
