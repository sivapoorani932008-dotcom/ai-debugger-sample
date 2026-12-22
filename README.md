# AI Debugger

AI Debugger is a 2D browser game project for **Project G0462**. Play Level 1 as DebugBot in a cyber-themed Canvas laboratory: learn the controls, inspect simple robot logic at a terminal, and find the faulty condition in five beginner-friendly malfunction scenarios. Level 2 opens into an advanced digital lab preview with switch diagnostics, a security door, and electronic platforms.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js          # Application entry point and menu wiring
├── src/
│   ├── collision.js       # Platform, wall, and interactable collision queries
│   ├── debug-challenges.js # Beginner-friendly malfunction scenarios and logic
│   ├── game.js            # Game state, movement, and debugging progress
│   ├── game-loop.js       # Reusable requestAnimationFrame loop
│   ├── debugbot.js       # Canvas artwork and idle animation for DebugBot
│   ├── input.js          # Keyboard input state
│   ├── lab-background.js # Animated laboratory Canvas scene
│   ├── levels.js         # Per-level layouts, platforms, and interactive objects
│   ├── menu.js           # Main menu, instructions, and exit navigation
│   ├── player.js         # Player movement and physics
│   ├── renderer.js       # Canvas setup, resizing, and rendering
│   └── ui.js             # Level and input status display
└── README.md
```

## Movement controls

- Move left/right with the arrow keys or **A/D**.
- Jump with **Up**, **W**, or **Space**.
- Press **E** near the debug terminal to inspect the next Level 1 puzzle or interact with Level 2 switches.
- DebugBot accelerates smoothly, jumps with gravity, collides with solid lab geometry, and is kept within level bounds.

## Debugging

Choose **Play** to read the Level 1 briefing and start the level. Move DebugBot to the lab terminal and press **E** to inspect a malfunction. Compare each logic condition to the robot's problem and select the line that does not fit. Incorrect selections give a scenario-specific hint and do not reduce your score; correct selections explain the fix, earn 100 points, and save a checkpoint. Return to the terminal for the next puzzle. Solving all five malfunctions completes Level 1. **Continue** opens the Level 2 environment preview. DebugBot starts Level 2 with 3 of 5 debugging energy: incorrect switch answers cost one energy, while correct fixes restore one up to the maximum. A low-energy warning appears at one unit; reaching zero shuts down the run. Use **Retry Level 2** to start the environment over. Debug the platform relay before activating it, then use its powered platforms and solve the security switch diagnostic to unlock the data-vault door. Repaired switches can be toggled with **E**. **Replay Level 1** restarts the tutorial.

## Run locally

Open the project folder in VS Code and use the **Live Server** extension, or serve the folder with any local HTTP server. The page uses native JavaScript modules, which require an HTTP server rather than opening `index.html` directly as a `file://` URL.

The Exit option displays a session-ended screen; close the browser tab manually.

## Requirements

- A modern browser with HTML5 Canvas and JavaScript module support
- Visual Studio Code (optional)

No build tools or package installation are required.
