import { findNearbyInteractiveObject } from "./collision.js";
import {
  ADVANCED_DEBUG_CHALLENGES,
  DEBUG_CHALLENGES,
  ENVIRONMENT_SWITCH_CHALLENGES,
} from "./debug-challenges.js";
import { createLevelInstance, LEVELS } from "./levels.js";
import { createPlayer, updatePlayer } from "./player.js";

const POINTS_PER_CHALLENGE = 100;
export const MAX_DEBUG_ENERGY = 5;
export const STARTING_DEBUG_ENERGY = 3;
export const LOW_DEBUG_ENERGY_THRESHOLD = 1;
const DEBUG_ENERGY_COST = 1;
const DEBUG_ENERGY_REWARD = 1;

function createDebuggingState() {
  return {
    active: false,
    context: "level1",
    challengeIndex: 0,
    environmentChallengeId: null,
    solvedChallengeIds: [],
    selectedLineId: null,
    feedback: null,
  };
}

export function createGame() {
  const level = createLevelInstance(0);

  return {
    currentLevelIndex: 0,
    elapsedSeconds: 0,
    gameTimerSeconds: 0,
    paused: false,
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
    environmentPreview: false,
    environmentFeedback: null,
    environmentFeedbackExpiresAt: 0,
    debugEnergy: STARTING_DEBUG_ENERGY,
    resourceFailure: false,
    level2Complete: false,
    level3Unlocked: false,
    gameComplete: false,
    score: 0,
    solvedSwitchIds: [],
    rewardedSwitchChallengeIds: [],
    solvedAdvancedIds: [],
    debugging: createDebuggingState(),
    level,
    levelCount: LEVELS.length,
    player: createPlayer(level.spawn),
  };
}

export function getCurrentDebugChallenge(debugging) {
  if (debugging.context === "environment-switch") {
    const challenge = ENVIRONMENT_SWITCH_CHALLENGES.find(
      (candidate) => candidate.id === debugging.environmentChallengeId,
    );
    if (!challenge) {
      throw new RangeError(
        `Unknown environment challenge: ${debugging.environmentChallengeId}.`,
      );
    }
    return challenge;
  }
  if (debugging.context === "advanced-core") {
    const challenge = ADVANCED_DEBUG_CHALLENGES.find(
      (candidate) => candidate.id === debugging.environmentChallengeId,
    );
    if (!challenge) {
      throw new RangeError(
        `Unknown advanced challenge: ${debugging.environmentChallengeId}.`,
      );
    }
    return challenge;
  }

  const challenge = DEBUG_CHALLENGES[debugging.challengeIndex];
  if (!challenge) {
    throw new RangeError(
      `No debugging challenge exists at index ${debugging.challengeIndex}.`,
    );
  }
  return challenge;
}

export function updateGame(game, inputState, deltaSeconds) {
  const interactPressed = inputState.interact && !game.inputState.interact;
  game.elapsedSeconds += Math.max(0, deltaSeconds);
  game.inputState = { ...inputState };
  if (game.paused) {
    game.player.velocityX = 0;
    return;
  }
  const timerActive =
    (game.levelStarted || game.environmentPreview) &&
    !game.resourceFailure &&
    !game.level2Complete &&
    !game.gameComplete &&
    !(game.levelComplete && !game.environmentPreview);
  if (timerActive) {
    game.gameTimerSeconds += Math.max(0, deltaSeconds);
  }
  if (
    game.environmentFeedback &&
    game.elapsedSeconds >= game.environmentFeedbackExpiresAt
  ) {
    game.environmentFeedback = null;
  }
  if (
    game.checkpointMessage &&
    game.elapsedSeconds >= game.checkpointMessageExpiresAt
  ) {
    game.checkpointMessage = null;
  }
  const canMovePlayer =
    !game.resourceFailure &&
    !game.level2Complete &&
    !game.gameComplete &&
    (game.environmentPreview || (game.levelStarted && !game.levelComplete));
  if (!game.gameComplete) {
    for (const object of game.level.objects) {
      if (object.kind === "moving-obstacle") {
        const wave = Math.sin(game.elapsedSeconds * object.speed + object.phase);
        object.x = object.baseX + wave * (object.rangeX ?? 0);
        object.y = object.baseY + wave * (object.rangeY ?? 0);
      }
    }
  }
  if (!canMovePlayer || game.debugging.active) {
    game.player.velocityX = 0;
  } else {
    updatePlayer(game.player, game.inputState, deltaSeconds, game.level);
  }
  game.nearbyInteractiveObject =
    canMovePlayer
      ? findNearbyInteractiveObject(game.player, game.level.objects)
      : null;

  if (interactPressed && game.environmentPreview && game.nearbyInteractiveObject) {
    interactWithEnvironment(game, game.nearbyInteractiveObject);
  } else if (
    interactPressed &&
    game.currentLevelIndex === 2 &&
    !game.debugging.active &&
    game.nearbyInteractiveObject
  ) {
    interactWithCoreSystem(game, game.nearbyInteractiveObject);
  } else if (
    interactPressed &&
    !game.environmentPreview &&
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

function interactWithCoreSystem(game, object) {
  const challenge = ADVANCED_DEBUG_CHALLENGES.find(
    (candidate) => candidate.panelId === object.id,
  );
  if (!challenge) {
    return;
  }
  if (
    challenge.requiresPanelId &&
    !game.solvedAdvancedIds.includes(challenge.requiresPanelId)
  ) {
    const required = game.level.objects.find(
      (candidate) => candidate.id === challenge.requiresPanelId,
    );
    game.checkpointMessage =
      `SOLVE ${required?.label ?? "PREVIOUS PANEL"} FIRST`;
    game.checkpointMessageExpiresAt = game.elapsedSeconds + 2.5;
    return;
  }
  if (game.solvedAdvancedIds.includes(object.id)) {
    game.checkpointMessage = `${object.label} ALREADY STABILIZED`;
    game.checkpointMessageExpiresAt = game.elapsedSeconds + 2;
    return;
  }
  game.debugging.active = true;
  game.debugging.context = "advanced-core";
  game.debugging.environmentChallengeId = challenge.id;
  game.debugging.selectedLineId = null;
  game.debugging.feedback = null;
  game.checkpointMessage = null;
}

function interactWithEnvironment(game, object) {
  if (object.kind === "environment-switch") {
    if (object.requiresActiveSwitchId) {
      const requiredSwitch = game.level.objects.find(
        (candidate) => candidate.id === object.requiresActiveSwitchId,
      );
      if (!requiredSwitch) {
        throw new Error(
          `Switch ${object.id} references a missing prerequisite switch.`,
        );
      }
      if (!requiredSwitch.active) {
        game.environmentFeedback =
          `${requiredSwitch.label} MUST BE ONLINE FIRST`;
        game.environmentFeedbackExpiresAt = game.elapsedSeconds + 2;
        return;
      }
    }

    if (!object.repaired) {
      startEnvironmentSwitchDebugging(game, object);
      return;
    }

    setEnvironmentSwitchActive(game, object, !object.active);
    if (object.controlsPlatforms) {
      game.environmentFeedback = object.active
        ? "POWER SWITCH ON — ELECTRONIC PLATFORMS ACTIVE"
        : "POWER SWITCH OFF — ELECTRONIC PLATFORMS DISABLED";
    } else if (object.controlsDoorId) {
      game.environmentFeedback = object.active
        ? "SECURITY SWITCH ON — DATA VAULT UNLOCKED"
        : "SECURITY SWITCH OFF — DATA VAULT LOCKED";
    }
  } else if (object.kind === "locked-door") {
    if (object.unlocked && game.solvedSwitchIds.length >= ENVIRONMENT_SWITCH_CHALLENGES.length) {
      game.level2Complete = true;
      game.level3Unlocked = true;
      game.debugging.active = false;
      game.environmentFeedback = "LEVEL 2 COMPLETE — LEVEL 3 UNLOCKED";
    } else if (object.unlocked) {
      game.environmentFeedback =
        "SYNC THE DATA NODE BEFORE ENTERING THE DATA VAULT";
    } else {
      game.environmentFeedback =
        "DATA VAULT LOCKED — ACTIVATE THE SECURITY SWITCH";
    }
  } else if (object.kind === "data-node") {
    if (object.requiresActiveSwitchId) {
      const requiredSwitch = game.level.objects.find(
        (candidate) => candidate.id === object.requiresActiveSwitchId,
      );
      if (requiredSwitch && !requiredSwitch.active) {
        game.environmentFeedback =
          `${requiredSwitch.label} MUST BE ONLINE FIRST`;
        game.environmentFeedbackExpiresAt = game.elapsedSeconds + 2;
        return;
      }
    }
    if (!object.repaired) {
      startEnvironmentSwitchDebugging(game, object);
      return;
    }
    game.environmentFeedback =
      "DATA NODE SYNCED — ENTER THE DATA VAULT DOOR TO COMPLETE LEVEL 2";
  } else {
    game.environmentFeedback = `${object.label} INSPECTED`;
  }

  game.environmentFeedbackExpiresAt = game.elapsedSeconds + 2;
}

function startEnvironmentSwitchDebugging(game, object) {
  const challenge = ENVIRONMENT_SWITCH_CHALLENGES.find(
    (candidate) => candidate.id === object.challengeId,
  );
  if (!challenge || challenge.switchId !== object.id) {
    throw new Error(`Switch ${object.id} has no matching diagnostic puzzle.`);
  }

  game.debugging.active = true;
  game.debugging.context = "environment-switch";
  game.debugging.environmentChallengeId = challenge.id;
  game.debugging.selectedLineId = null;
  game.debugging.feedback = null;
  game.environmentFeedback = null;
}

function setEnvironmentSwitchActive(game, object, active) {
  object.active = active;
  if (object.controlsPlatforms) {
    for (const platformId of object.controlsPlatforms) {
      const platform = game.level.platforms.find(
        (candidate) => candidate.id === platformId,
      );
      if (!platform) {
        throw new Error(
          `Switch ${object.id} references a missing platform: ${platformId}.`,
        );
      }
      platform.active = active;
    }
  }

  if (object.controlsDoorId) {
    const door = game.level.objects.find(
      (candidate) => candidate.id === object.controlsDoorId,
    );
    if (!door) {
      throw new Error(`Switch ${object.id} references a missing door.`);
    }
    door.unlocked = active;
    door.solid = !active;
  }
}

export function togglePause(game) {
  game.paused = !game.paused;
  if (game.paused) {
    game.player.velocityX = 0;
  }
}

export function restartCurrentLevel(game) {
  game.paused = false;
  if (game.currentLevelIndex === 1) {
    game.level = createLevelInstance(1);
    game.player = createPlayer(game.level.spawn);
    game.solvedSwitchIds = [];
    game.rewardedSwitchChallengeIds = [];
    game.debugEnergy = STARTING_DEBUG_ENERGY;
    game.resourceFailure = false;
    game.level2Complete = false;
    game.environmentFeedback = null;
    game.environmentFeedbackExpiresAt = 0;
    game.debugging = createDebuggingState();
    return;
  }
  if (game.currentLevelIndex === 2) {
    game.level = createLevelInstance(2);
    game.player = createPlayer(game.level.spawn);
    game.solvedAdvancedIds = [];
    game.gameComplete = false;
    game.debugging = createDebuggingState();
    game.checkpointMessage = "LEVEL 3 RESTARTED";
    game.checkpointMessageExpiresAt = game.elapsedSeconds + 2.5;
    return;
  }
  game.debugging = createDebuggingState();
  game.level = createLevelInstance(0);
  game.player = createPlayer(game.level.spawn);
  game.levelComplete = false;
  game.levelStarted = true;
  game.score = 0;
  game.gameTimerSeconds = 0;
  game.checkpointMessage = "LEVEL 1 RESTARTED";
  game.checkpointMessageExpiresAt = game.elapsedSeconds + 2.5;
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
    (game.levelComplete && debugging.context !== "environment-switch") ||
    debugging.feedback?.type === "correct"
  ) {
    return;
  }

  const challenge = getCurrentDebugChallenge(debugging);
  const line = challenge.lines.find((candidate) => candidate.id === lineId);
  if (!line) {
    throw new RangeError(`Unknown code line: ${lineId}.`);
  }

  debugging.selectedLineId = lineId;
  if (lineId === challenge.faultyLineId) {
    let pointsEarned = 0;
    let energyRestored = 0;
    if (
      debugging.context === "advanced-core" &&
      !game.solvedAdvancedIds.includes(challenge.panelId)
    ) {
      game.solvedAdvancedIds.push(challenge.panelId);
      pointsEarned = POINTS_PER_CHALLENGE * 2;
      game.score += pointsEarned;
    } else if (
      debugging.context === "environment-switch" &&
      !game.solvedSwitchIds.includes(challenge.switchId)
    ) {
      game.solvedSwitchIds.push(challenge.switchId);
    }
    if (
      debugging.context === "environment-switch" &&
      !game.rewardedSwitchChallengeIds.includes(challenge.id)
    ) {
      game.rewardedSwitchChallengeIds.push(challenge.id);
      pointsEarned = POINTS_PER_CHALLENGE;
      game.score += pointsEarned;
      const previousEnergy = game.debugEnergy;
      game.debugEnergy = Math.min(
        MAX_DEBUG_ENERGY,
        game.debugEnergy + DEBUG_ENERGY_REWARD,
      );
      energyRestored = game.debugEnergy - previousEnergy;
    } else if (
      debugging.context !== "environment-switch" &&
      !debugging.solvedChallengeIds.includes(challenge.id)
    ) {
      debugging.solvedChallengeIds.push(challenge.id);
      pointsEarned = POINTS_PER_CHALLENGE;
      game.score += pointsEarned;
    }
    debugging.feedback = {
      type: "correct",
      message: challenge.explanation,
      correction: challenge.correction,
      pointsEarned,
      energyRestored,
    };
  } else {
    debugging.feedback = {
      type: "incorrect",
      message: `Not quite. Hint: ${challenge.hint}`,
      correction: "",
    };
    if (debugging.context === "environment-switch") {
      game.debugEnergy = Math.max(0, game.debugEnergy - DEBUG_ENERGY_COST);
      if (game.debugEnergy === 0) {
        failLevel2ForEnergy(game);
      }
    }
  }
}

function failLevel2ForEnergy(game) {
  game.resourceFailure = true;
  game.debugging.active = false;
  game.debugging.context = "level1";
  game.debugging.environmentChallengeId = null;
  game.debugging.selectedLineId = null;
  game.debugging.feedback = null;
  game.environmentFeedback = null;
  game.nearbyInteractiveObject = null;
}

export function advanceDebugging(game) {
  const debugging = game.debugging;
  if (
    !debugging.active ||
    debugging.feedback?.type !== "correct" ||
    (game.levelComplete && debugging.context !== "environment-switch")
  ) {
    return;
  }

  if (debugging.context === "advanced-core") {
    const challenge = getCurrentDebugChallenge(debugging);
    const panel = game.level.objects.find(
      (object) => object.id === challenge.panelId,
    );
    if (panel) {
      panel.active = true;
    }
    debugging.active = false;
    debugging.context = "level1";
    debugging.environmentChallengeId = null;
    debugging.selectedLineId = null;
    debugging.feedback = null;
    if (game.solvedAdvancedIds.length >= ADVANCED_DEBUG_CHALLENGES.length) {
      game.gameComplete = true;
      game.checkpointMessage = "ALL SYSTEMS RESTORED — AI CORE ONLINE";
      game.checkpointMessageExpiresAt = game.elapsedSeconds + 6;
    } else {
      game.checkpointMessage =
        `STEP ${challenge.step} / ${ADVANCED_DEBUG_CHALLENGES.length} COMPLETE — ${challenge.title}`;
      game.checkpointMessageExpiresAt = game.elapsedSeconds + 3;
    }
    return;
  }

  if (debugging.context === "environment-switch") {
    const challenge = getCurrentDebugChallenge(debugging);
    const environmentSwitch = game.level.objects.find(
      (object) => object.id === challenge.switchId,
    );
    if (!environmentSwitch) {
      throw new Error(
        `Challenge ${challenge.id} references a missing switch.`,
      );
    }

    environmentSwitch.repaired = true;
    setEnvironmentSwitchActive(game, environmentSwitch, true);
    if (environmentSwitch.controlsPlatforms) {
      game.environmentFeedback =
        "RELAY REPAIRED — ELECTRONIC PLATFORMS ONLINE";
    } else if (environmentSwitch.controlsDoorId) {
      game.environmentFeedback =
        "SECURITY LOGIC REPAIRED — DATA VAULT UNLOCKED";
    } else {
      game.environmentFeedback =
        "DATA NODE SYNCED — ENTER THE DATA VAULT DOOR TO COMPLETE LEVEL 2";
    }
    game.environmentFeedbackExpiresAt = game.elapsedSeconds + 3;
    debugging.active = false;
    debugging.context = "level1";
    debugging.environmentChallengeId = null;
    debugging.selectedLineId = null;
    debugging.feedback = null;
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
  if (game.levelComplete || game.gameComplete) {
    game.debugging = createDebuggingState();
    game.level = createLevelInstance(0);
    game.player = createPlayer(game.level.spawn);
    game.currentLevelIndex = 0;
    game.levelComplete = false;
    game.level2Complete = false;
    game.level3Unlocked = false;
    game.gameComplete = false;
    game.nextLevelPreview = false;
    game.environmentPreview = false;
    game.environmentFeedback = null;
    game.environmentFeedbackExpiresAt = 0;
    game.debugEnergy = STARTING_DEBUG_ENERGY;
    game.resourceFailure = false;
    game.solvedSwitchIds = [];
    game.rewardedSwitchChallengeIds = [];
    game.solvedAdvancedIds = [];
    game.score = 0;
    game.gameTimerSeconds = 0;
    game.paused = false;
    game.levelStarted = true;
    game.checkpointMessage = null;
    game.checkpointMessageExpiresAt = 0;
    game.interactionFeedback = null;
  }
}

export function continueLevel(game) {
  if (game.levelComplete) {
    game.nextLevelPreview = true;
    game.environmentPreview = true;
    game.currentLevelIndex = 1;
    game.level = createLevelInstance(1);
    game.player = createPlayer(game.level.spawn);
    game.solvedSwitchIds = [];
    game.debugEnergy = STARTING_DEBUG_ENERGY;
    game.resourceFailure = false;
    game.level2Complete = false;
    game.environmentFeedback = null;
    game.environmentFeedbackExpiresAt = 0;
    game.nearbyInteractiveObject = null;
  }
}

export function retryLevel2(game) {
  if (!game.resourceFailure && !game.level2Complete) {
    return;
  }

  game.nextLevelPreview = true;
  game.environmentPreview = true;
  game.currentLevelIndex = 1;
  game.level = createLevelInstance(1);
  game.player = createPlayer(game.level.spawn);
  game.solvedSwitchIds = [];
  game.rewardedSwitchChallengeIds = [];
  game.debugEnergy = STARTING_DEBUG_ENERGY;
  game.resourceFailure = false;
  game.level2Complete = false;
  game.debugging.active = false;
  game.debugging.context = "level1";
  game.debugging.environmentChallengeId = null;
  game.debugging.selectedLineId = null;
  game.debugging.feedback = null;
  game.environmentFeedback = null;
  game.environmentFeedbackExpiresAt = 0;
  game.nearbyInteractiveObject = null;
  game.interactionFeedback = null;
}

export function continueToLevel3(game) {
  if (!game.level3Unlocked) {
    return;
  }

  game.level2Complete = false;
  game.resourceFailure = false;
  game.nextLevelPreview = false;
  game.environmentPreview = false;
  game.currentLevelIndex = 2;
  game.level = createLevelInstance(2);
  game.player = createPlayer(game.level.spawn);
  game.debugging = createDebuggingState();
  game.levelComplete = false;
  game.levelStarted = true;
  game.environmentFeedback = null;
  game.environmentFeedbackExpiresAt = 0;
  game.nearbyInteractiveObject = null;
  game.interactionFeedback = null;
  game.checkpointMessage = "LEVEL 3 UNLOCKED — CORE SYSTEM ONLINE";
  game.checkpointMessageExpiresAt = game.elapsedSeconds + 4;
}

export function returnToLevelComplete(game) {
  game.nextLevelPreview = false;
  game.resourceFailure = false;
  if (game.environmentPreview) {
    game.environmentPreview = false;
    game.currentLevelIndex = 0;
    game.level = createLevelInstance(0);
    game.player = createPlayer(game.level.spawn);
    game.environmentFeedback = null;
    game.environmentFeedbackExpiresAt = 0;
    game.nearbyInteractiveObject = null;
  }
}

export function closeDebugging(game) {
  if (
    game.debugging.context === "environment-switch" ||
    game.debugging.context === "advanced-core"
  ) {
    game.debugging.active = false;
    game.debugging.context = "level1";
    game.debugging.environmentChallengeId = null;
    game.debugging.selectedLineId = null;
    game.debugging.feedback = null;
    return;
  }
  game.debugging.active = false;
  game.player.velocityX = 0;
  if (game.debugging.feedback?.type === "correct") {
    game.checkpointMessage =
      `CHECKPOINT ${game.debugging.solvedChallengeIds.length} OF ${DEBUG_CHALLENGES.length} SAVED`;
    game.checkpointMessageExpiresAt = game.elapsedSeconds + 4;
  }
}
