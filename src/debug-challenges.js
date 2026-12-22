export const DEBUG_CHALLENGES = Object.freeze([
  Object.freeze({
    id: "stuck-motor",
    title: "DEBUGBOT WON'T MOVE",
    diagnosis: "DebugBot has battery power, but the motor never starts.",
    faultyLineId: "battery-check-negative",
    hint: "A charged battery is positive. Compare the condition to that fact.",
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
    hint: "DebugBot can only jump while it is standing on the ground.",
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
    hint: "The fan should turn on when the core is above its safe limit.",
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
  Object.freeze({
    id: "locked-lab-door",
    title: "LAB DOOR STAYS LOCKED",
    diagnosis: "The lab door should open after access has been granted.",
    faultyLineId: "open-door-without-access",
    hint: "The door should open only when access is granted.",
    correction: "if (accessGranted) { openDoor(); }",
    explanation: "The door should open when access is granted, not denied.",
    lines: Object.freeze([
      Object.freeze({
        id: "open-door-with-access",
        code: "if (accessGranted) { openDoor(); }",
      }),
      Object.freeze({
        id: "open-door-without-access",
        code: "if (!accessGranted) { openDoor(); }",
      }),
      Object.freeze({
        id: "lock-door",
        code: "if (doorIsOpen) { secureDoor(); }",
      }),
    ]),
  }),
  Object.freeze({
    id: "obstacle-sensor",
    title: "OBSTACLE SENSOR IGNORED",
    diagnosis: "DebugBot must stop its motor when the sensor sees an obstacle.",
    faultyLineId: "stop-without-obstacle",
    hint: "The motor should stop when an obstacle is detected.",
    correction: "if (obstacleDetected) { motorEnabled = false; }",
    explanation: "The motor should stop when the obstacle sensor is active.",
    lines: Object.freeze([
      Object.freeze({
        id: "stop-for-obstacle",
        code: "if (obstacleDetected) { motorEnabled = false; }",
      }),
      Object.freeze({
        id: "stop-without-obstacle",
        code: "if (!obstacleDetected) { motorEnabled = false; }",
      }),
      Object.freeze({
        id: "move-if-enabled",
        code: "if (motorEnabled) { moveForward(); }",
      }),
    ]),
  }),
]);
