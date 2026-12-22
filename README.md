# AI Debugger

AI Debugger is a 2D browser game project for **Project G0462**. The project includes a cyber-themed main menu with Play, Instructions, and Exit screens, an animated Canvas cyber laboratory that adapts across three level palettes, and DebugBot, a custom white-and-navy robot with glowing cyan eyes and a gentle idle animation. Reusable modules handle rendering, player movement, wall and platform collisions, interactive terminals, keyboard input, levels, and UI. Full gameplay is still in development.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js          # Application entry point and menu wiring
├── src/
│   ├── collision.js       # Platform, wall, and interactable collision queries
│   ├── game.js            # Game state and update flow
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

## Run locally

Open the project folder in VS Code and use the **Live Server** extension, or serve the folder with any local HTTP server. The page uses native JavaScript modules, which require an HTTP server rather than opening `index.html` directly as a `file://` URL.

The Exit option displays a session-ended screen; close the browser tab manually.

## Requirements

- A modern browser with HTML5 Canvas and JavaScript module support
- Visual Studio Code (optional)

No build tools or package installation are required.
