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

const CORE_LAB_PLATFORMS = Object.freeze([
  Object.freeze({ x: 0, y: 414, width: 960 }),
  Object.freeze({
    id: "core-platform-1",
    x: 150,
    y: 342,
    width: 112,
    type: "electronic",
    active: true,
  }),
  Object.freeze({
    id: "core-platform-2",
    x: 310,
    y: 280,
    width: 120,
    type: "electronic",
    active: true,
  }),
  Object.freeze({
    id: "core-platform-3",
    x: 472,
    y: 220,
    width: 136,
    type: "electronic",
    active: true,
  }),
  Object.freeze({
    id: "core-platform-4",
    x: 648,
    y: 280,
    width: 118,
    type: "electronic",
    active: true,
  }),
  Object.freeze({
    id: "core-platform-5",
    x: 786,
    y: 336,
    width: 108,
    type: "electronic",
    active: true,
  }),
]);

const CORE_LAB_OBJECTS = Object.freeze([
  Object.freeze({
    id: "core-panel-alpha",
    label: "COOLING CONTROL PANEL",
    kind: "control-panel",
    x: 184,
    y: 292,
    width: 44,
    height: 50,
    solid: false,
    interactive: true,
    active: false,
  }),
  Object.freeze({
    id: "core-panel-beta",
    label: "ROUTING CONTROL PANEL",
    kind: "control-panel",
    x: 518,
    y: 170,
    width: 44,
    height: 50,
    solid: false,
    interactive: true,
    active: false,
  }),
  Object.freeze({
    id: "core-drone-1",
    label: "SECURITY DRONE A",
    kind: "moving-obstacle",
    x: 300,
    y: 368,
    baseX: 300,
    baseY: 368,
    rangeX: 165,
    rangeY: 0,
    speed: 1.4,
    phase: 0,
    width: 34,
    height: 22,
    solid: false,
    interactive: false,
  }),
  Object.freeze({
    id: "core-drone-2",
    label: "SECURITY DRONE B",
    kind: "moving-obstacle",
    x: 610,
    y: 242,
    baseX: 610,
    baseY: 242,
    rangeX: 0,
    rangeY: 88,
    speed: 1.8,
    phase: 1.6,
    width: 34,
    height: 22,
    solid: false,
    interactive: false,
  }),
  Object.freeze({
    id: "core-console",
    label: "AI CORE CONSOLE",
    kind: "core-console",
    x: 820,
    y: 350,
    width: 46,
    height: 64,
    solid: true,
    interactive: true,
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

function createCoreLevel() {
  return Object.freeze({
    id: "level-3",
    name: "CORE SYSTEM",
    spawn: Object.freeze({ x: 96, y: 414 }),
    platforms: CORE_LAB_PLATFORMS,
    walls: LAB_WALLS,
    objects: CORE_LAB_OBJECTS,
  });
}

export const LEVELS = Object.freeze([
  createLevel("level-1", "INITIALIZATION", "debug-terminal", "DEBUG TERMINAL"),
  createDataLevel(),
  createCoreLevel(),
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
