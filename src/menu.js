const VIEWS = new Set(["menu", "instructions", "play", "exit"]);

export class MenuController {
  constructor(root, { onPlay = () => {}, onLeavePlay = () => {} } = {}) {
    if (!root) {
      throw new Error("MenuController requires a root element.");
    }

    this.root = root;
    this.onPlay = onPlay;
    this.onLeavePlay = onLeavePlay;
    this.currentView = "menu";
    this.screens = [...root.querySelectorAll("[data-menu-screen]")];
    this.handleClick = this.handleClick.bind(this);

    if (this.screens.length !== VIEWS.size) {
      throw new Error("MenuController requires a screen for each menu view.");
    }

    this.root.addEventListener("click", this.handleClick);
    this.show("menu");
  }

  show(view) {
    if (!VIEWS.has(view)) {
      throw new RangeError(`Unknown menu view: ${view}.`);
    }

    if (view === this.currentView) {
      return;
    }

    if (this.currentView === "play") {
      this.onLeavePlay();
    }
    if (view === "play") {
      this.onPlay();
    }

    this.currentView = view;
    for (const screen of this.screens) {
      screen.hidden = screen.dataset.menuScreen !== view;
    }

    const heading = this.root.querySelector(
      `[data-menu-screen="${view}"] h1, [data-menu-screen="${view}"] h2`,
    );
    if (heading) {
      heading.focus();
    }
  }

  handleClick(event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const button = event.target.closest("[data-menu-action]");
    if (!button || !this.root.contains(button)) {
      return;
    }

    switch (button.dataset.menuAction) {
      case "play":
        this.show("play");
        break;
      case "instructions":
        this.show("instructions");
        break;
      case "exit":
        this.show("exit");
        break;
      case "back":
        this.show("menu");
        break;
    }
  }

  destroy() {
    this.root.removeEventListener("click", this.handleClick);
    if (this.currentView === "play") {
      this.onLeavePlay();
    }
  }
}
