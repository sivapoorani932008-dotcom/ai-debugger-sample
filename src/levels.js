const LAB_PLATFORMS = Object.freeze([
  Object.freeze({ x: 0, y: 414, width: 960 }),
  Object.freeze({ x: 294, y: 285, width: 138 }),
  Object.freeze({ x: 475, y: 240, width: 138 }),
  Object.freeze({ x: 656, y: 285, width: 138 }),
]);

const LAB_WALLS = Object.freeze([
  Object.freeze({ x: 0, y: 0, width: 18, height: 414 }),
  Object.freeze({ x: 942, y: 0, width: 18, height: 414 }),
]);

const DATA_LAB_PLATFORMS = Object.freeze([
  Object.freeze({ x: 0, y: 414, width: 960 }),
  Object.freeze({
    id: "data-platform-1",
    x: 255,
    y: 330,
    width: 128,
    type: "electronic",
    active: false,
  }),
  Object.freeze({
    id: "data-platform-2",
    x: 415,
    y: 270,
    width: 140,
    type: "electronic",
    active: false,
  }),
  Object.freeze({
    id: "data-platform-3",
    x: 590,
    y: 315,
    width: 128,
    type: "electronic",
    active: false,
  }),
  Object.freeze({
    id: "data-platform-4",
    x: 680,
    y: 220,
    width: 122,
    type: "electronic",
    active: false,
  }),
]);

const DATA_LAB_OBJECTS = Object.freeze([
  Object.freeze({
    id: "platform-power-switch",
    label: "PLATFORM POWER SWITCH",
    kind: "environment-switch",
    switchType: "platforms",
    challengeId: "platform-power-logic",
    controlsPlatforms: Object.freeze([
      "data-platform-1",
      "data-platform-2",
      "data-platform-3",
      "data-platform-4",
    ]),
    x: 176,
    y: 356,
    width: 40,
    height: 54,
    solid: false,
    interactive: true,
    active: false,
    repaired: false,
  }),
  Object.freeze({
    id: "data-node",
    label: "DATA NODE",
    kind: "data-node",
    challengeId: "data-node-sync-logic",
    requiresActiveSwitchId: "security-switch",
    x: 452,
    y: 350,
    width: 42,
    height: 64,
    solid: false,
    interactive: true,
    active: false,
    repaired: false,
  }),
  Object.freeze({
    id: "security-switch",
    label: "SECURITY RELEASE SWITCH",
    kind: "environment-switch",
    switchType: "door",
    controlsDoorId: "data-vault-door",
    challengeId: "security-release-logic",
    requiresActiveSwitchId: "platform-power-switch",
    x: 664,
    y: 356,
    width: 40,
    height: 54,
    solid: false,
    interactive: true,
    active: false,
    repaired: false,
  }),
  Object.freeze({
    id: "data-vault-door",
    label: "DATA VAULT DOOR",
    kind: "locked-door",
    x: 810,
    y: 302,
    width: 36,
    height: 112,
    solid: true,
    interactive: true,
    unlocked: false,
  }),
]);

function createLevel(id, name, objectId, objectLabel) {
  return Object.freeze({
    id,
    name,
    spawn: Object.freeze({ x: 240, y: 414 }),
    platforms: LAB_PLATFORMS,
    walls: LAB_WALLS,
    objects: Object.freeze([
      Object.freeze({
        id: objectId,
        label: objectLabel,
        x: 825,
        y: 350,
        width: 42,
        height: 64,
        solid: true,
        interactive: true,
      }),
    ]),
  });
}

function createDataLevel() {
  return Object.freeze({
    id: "level-2",
    name: "DATA STREAM",
    spawn: Object.freeze({ x: 126, y: 414 }),
    platforms: DATA_LAB_PLATFORMS,
    walls: LAB_WALLS,
    objects: DATA_LAB_OBJECTS,
  });
}

export const LEVELS = Object.freeze([
  createLevel("level-1", "INITIALIZATION", "debug-terminal", "DEBUG TERMINAL"),
  createDataLevel(),
  createLevel("level-3", "CORE SYSTEM", "core-console", "CORE CONSOLE"),
]);

export function getLevel(index) {
  const level = LEVELS[index];

  if (!level) {
    throw new RangeError(`No level exists at index ${index}.`);
  }

  return level;
}

export function createLevelInstance(index) {
  const definition = getLevel(index);

  return {
    ...definition,
    spawn: { ...definition.spawn },
    platforms: definition.platforms.map((platform) => ({ ...platform })),
    walls: definition.walls.map((wall) => ({ ...wall })),
    objects: definition.objects.map((object) => ({
      ...object,
      ...(object.controlsPlatforms
        ? { controlsPlatforms: [...object.controlsPlatforms] }
        : {}),
    })),
  };
}
