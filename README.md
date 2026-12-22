# AI Debugger — Project G0462

AI Debugger is a 2D browser-based puzzle platformer for **Project G0462**. Guide **DebugBot** through three cyber laboratories, inspect faulty code, manage debugging energy, and restore the AI Core.

## Levels

1. **Level 1 — INITIALIZATION (`DEBUGGING BASICS`)**
   - Move to the lab terminal and press **E** to solve five single-line logic errors.
   - Each correct fix awards **100 points** and saves a checkpoint.
2. **Level 2 — DATA STREAM**
   - Combines logic debugging, connected switches, and a limited **Debug Energy** resource (starts at **3 / 5**, **-1** on incorrect answers, **+1** on correct fixes capped at 5).
   - A low-energy warning appears at **1** unit; reaching **0** triggers a system shutdown with **Retry Level 2**.
   - Solve the chain: **Platform Power Switch** → **Security Release Switch** → **Data Node** → enter the unlocked **Data Vault Door** to unlock Level 3.
3. **Level 3 — CORE SYSTEM**
   - High-tech AI control room featuring multi-tier electronic platforms and moving security drones.
   - Solve three sequential, multi-condition debugging puzzles (**200 points** each): **Cooling Control Panel** → **Routing Control Panel** → **AI Core Console**.
   - Restoring the final console completes the game, halts the drones, displays the final score, and shows the victory screen.

## Controls

- **Move Left / Right**: `←` / `→` or `A` / `D`
- **Jump**: `↑` / `W` / `Space`
- **Interact / Debug**: `E`
- **Pause / Resume**: **PAUSE** / **RESUME** button in the HUD bar
- **Restart Current Level**: **RESTART** button in the HUD bar

## Run Locally

Open `index.html` with a local static server (for example, the VS Code **Live Server** extension, or `python -m http.server 8080` in the project directory) because the game uses ES modules (`type="module"`).
