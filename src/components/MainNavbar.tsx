import React from "react";
import { THEME_ICONS } from "../modules/theme";
import { isMacPlatform } from "../core/utilities";

export default function MainNavbar(): React.JSX.Element {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "approach", label: "Process" },
    { id: "features", label: "Features" },
    { id: "analytics", label: "Analytics" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="navbar container" aria-label="Primary navigation">
      <a className="logo" href="#home" title="Scroll to top" aria-label="Rayyan Ahmed home">
        <span className="logo-mark" aria-hidden="true">
          R
        </span>
        <span className="logo-text">Rayyan</span>
      </a>
      <div className="nav-wrapper" id="navigation-menu" data-nav-container>
        <ul className="nav-list">
          {navItems.map((item, index) => (
            <li key={item.id} title={`Go to ${item.label} section`}>
              <a className={`nav-link ${index === 0 ? "active" : ""}`} href={`#${item.id}`} data-section={item.id}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="nav-actions">
        <button
          type="button"
          className="theme-toggle"
          id="theme-toggle"
          title="Toggle theme"
          aria-label="Toggle color theme"
          aria-pressed="false"
        >
          <span className="theme-icon" aria-hidden="true">
            {document.documentElement.dataset.theme === "dark" ? THEME_ICONS.dark : THEME_ICONS.light}
          </span>
        </button>

        <button
          type="button"
          className="command-palette-toggle"
          id="command-toggle"
          title={`Open command palette (${isMacPlatform() ? "⌘+K" : "Ctrl+K"})`}
          aria-label="Open command palette (Command+K on Mac, Control+K on Windows/Linux)"
          aria-haspopup="dialog"
          aria-keyshortcuts="Meta+k Control+k"
        >
          <span className="command-icon" aria-hidden="true">
            ⌘
          </span>
        </button>

        <button
          className="menu-toggle"
          id="menu-toggle"
          type="button"
          aria-label="Open navigation menu"
          aria-controls="navigation-menu"
          aria-expanded="false"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
