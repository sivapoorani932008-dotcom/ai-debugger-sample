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

export const LEVELS = Object.freeze([
  createLevel("level-1", "INITIALIZATION", "debug-terminal", "DEBUG TERMINAL"),
  createLevel("level-2", "DATA STREAM", "data-node", "DATA NODE"),
  createLevel("level-3", "CORE SYSTEM", "core-console", "CORE CONSOLE"),
]);

export function getLevel(index) {
  const level = LEVELS[index];

  if (!level) {
    throw new RangeError(`No level exists at index ${index}.`);
  }

  return level;
}
