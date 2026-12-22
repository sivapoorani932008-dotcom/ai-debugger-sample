const LAB_PLATFORMS = Object.freeze([
  Object.freeze({ x: 0, y: 414, width: 960 }),
  Object.freeze({ x: 294, y: 285, width: 138 }),
  Object.freeze({ x: 475, y: 240, width: 138 }),
  Object.freeze({ x: 656, y: 285, width: 138 }),
]);

export const LEVELS = Object.freeze([
  Object.freeze({
    id: "level-1",
    name: "INITIALIZATION",
    spawn: Object.freeze({ x: 240, y: 414 }),
    platforms: LAB_PLATFORMS,
  }),
  Object.freeze({
    id: "level-2",
    name: "DATA STREAM",
    spawn: Object.freeze({ x: 240, y: 414 }),
    platforms: LAB_PLATFORMS,
  }),
  Object.freeze({
    id: "level-3",
    name: "CORE SYSTEM",
    spawn: Object.freeze({ x: 240, y: 414 }),
    platforms: LAB_PLATFORMS,
  }),
]);

export function getLevel(index) {
  const level = LEVELS[index];

  if (!level) {
    throw new RangeError(`No level exists at index ${index}.`);
  }

  return level;
}
