export const DEBUG_CHALLENGES = Object.freeze([
  Object.freeze({
    id: "stuck-motor",
    title: "DEBUGBOT WON'T MOVE",
    diagnosis: "DebugBot has battery power, but the motor never starts.",
    faultyLineId: "battery-check-negative",
    correction: "if (batteryLevel > 0) { motorEnabled = true; }",
    explanation: "A charged battery is greater than zero, not less than zero.",
    lines: Object.freeze([
      Object.freeze({
        id: "battery-check-positive",
        code: "if (batteryLevel > 0) { motorEnabled = true; }",
      }),
      Object.freeze({
        id: "battery-check-negative",
        code: "if (batteryLevel < 0) { motorEnabled = true; }",
      }),
      Object.freeze({
        id: "start-motor",
        code: "if (motorEnabled) { startMotor(); }",
      }),
    ]),
  }),
  Object.freeze({
    id: "jump-lock",
    title: "JUMP COMMAND FAILS",
    diagnosis: "DebugBot can only jump while standing on a platform.",
    faultyLineId: "jump-while-airborne",
    correction: "if (robotIsGrounded) { jumpVelocity = -jumpPower; }",
    explanation: "The jump command should run while DebugBot is grounded.",
    lines: Object.freeze([
      Object.freeze({
        id: "jump-when-grounded",
        code: "if (robotIsGrounded) { jumpVelocity = -jumpPower; }",
      }),
      Object.freeze({
        id: "jump-while-airborne",
        code: "if (!robotIsGrounded) { jumpVelocity = -jumpPower; }",
      }),
      Object.freeze({
        id: "apply-gravity",
        code: "applyGravity();",
      }),
    ]),
  }),
  Object.freeze({
    id: "overheating-core",
    title: "CORE IS OVERHEATING",
    diagnosis: "The cooling fan must turn on when the core gets too hot.",
    faultyLineId: "cool-below-limit",
    correction: "if (temperature > safeLimit) { fanOn = true; }",
    explanation: "Cooling should start above the safe temperature limit.",
    lines: Object.freeze([
      Object.freeze({
        id: "cool-above-limit",
        code: "if (temperature > safeLimit) { fanOn = true; }",
      }),
      Object.freeze({
        id: "cool-below-limit",
        code: "if (temperature < safeLimit) { fanOn = true; }",
      }),
      Object.freeze({
        id: "run-cooling-fan",
        code: "if (fanOn) { coolCore(); }",
      }),
    ]),
  }),
]);
