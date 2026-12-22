# AI Debugger

AI Debugger is a 2D browser game project for **Project G0462**. The project includes a cyber-themed main menu with Play, Instructions, and Exit screens, plus a reusable Canvas renderer, animation loop, keyboard input handling, and modules for player state, levels, game updates, and UI. Gameplay is not implemented yet.

## Project structure

```text
.
├── index.html
├── style.css
├── script.js          # Application entry point and menu wiring
├── src/
│   ├── game.js        # Game state and update flow
│   ├── game-loop.js   # Reusable requestAnimationFrame loop
│   ├── input.js       # Keyboard input state
│   ├── levels.js      # Three level definitions
│   ├── menu.js        # Main menu, instructions, and exit navigation
│   ├── player.js      # Player state and update hook
│   ├── renderer.js    # Canvas setup, resizing, and rendering
│   └── ui.js          # Level and input status display
└── README.md
```

## Run locally

Open the project folder in VS Code and use the **Live Server** extension, or serve the folder with any local HTTP server. The page uses native JavaScript modules, which require an HTTP server rather than opening `index.html` directly as a `file://` URL.

The Exit option displays a session-ended screen; close the browser tab manually.

## Requirements

- A modern browser with HTML5 Canvas and JavaScript module support
- Visual Studio Code (optional)

No build tools or package installation are required.
