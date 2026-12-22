# AI Debugger

AI Debugger is a 2D browser game project for **Project G0462**. Explore a cyber-themed Canvas laboratory as DebugBot, inspect simple robot logic at terminals, and find the faulty condition in three beginner-friendly malfunction scenarios. Reusable modules handle rendering, player movement, collisions, debugging challenges, keyboard input, levels, and UI.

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
│   ├── levels.js         # Three level definitions
│   ├── menu.js           # Main menu, instructions, and exit navigation
│   ├── player.js         # Player movement and physics
│   ├── renderer.js       # Canvas setup, resizing, and rendering
│   └── ui.js             # Level and input status display
└── README.md
```

## Movement controls

- Move left/right with the arrow keys or **A/D**.
- Jump with **Up**, **W**, or **Space**.
- Press **E** near a lab terminal to interact.
- DebugBot accelerates smoothly, jumps with gravity, collides with solid lab geometry, and is kept within level bounds.

## Debugging

Press **E** near a terminal to start a debugging session. Read the malfunction description, inspect each logic line, and select the condition that causes the fault. Incorrect selections give a hint and can be retried; correct selections explain the fix and unlock the next scenario. The progress bar tracks the three malfunctions solved during the session.

## Run locally

Open the project folder in VS Code and use the **Live Server** extension, or serve the folder with any local HTTP server. The page uses native JavaScript modules, which require an HTTP server rather than opening `index.html` directly as a `file://` URL.

The Exit option displays a session-ended screen; close the browser tab manually.

## Requirements

- A modern browser with HTML5 Canvas and JavaScript module support
- Visual Studio Code (optional)

No build tools or package installation are required.
