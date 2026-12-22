export const LEVELS = Object.freeze([
  Object.freeze({
    id: "level-1",
    name: "INITIALIZATION",
    spawn: Object.freeze({ x: 240, y: 414 }),
  }),
  Object.freeze({
    id: "level-2",
    name: "DATA STREAM",
    spawn: Object.freeze({ x: 240, y: 414 }),
  }),
  Object.freeze({
    id: "level-3",
    name: "CORE SYSTEM",
    spawn: Object.freeze({ x: 240, y: 414 }),
  }),
]);

export function getLevel(index) {
  const level = LEVELS[index];

  if (!level) {
    throw new RangeError(`No level exists at index ${index}.`);
  }

  return level;
}
