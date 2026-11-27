// @vitest-environment jsdom

import { describe, it, expect, afterEach, beforeEach, vi } from "vitest";
import { render, screen, cleanup, fireEvent, act } from "@testing-library/react";
import { CommandPanel } from "./CommandPanel";

describe("📡 DECOUPLED DATA-DRIVEN COMMAND CENTER INTERACTION MATRIX", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    // Add this helper snippet to completely silence unmapped layout warning strings in low-RAM test pipelines
    window.HTMLElement.prototype.scrollIntoView = vi.fn((options) => {
      return { context: "mocked-viewport-coordinates", options };
    });
    document.documentElement.className = "";
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("should mount database layout parameters cleanly when custom window events fire", async () => {
    render(<CommandPanel />);

    act(() => {
      window.dispatchEvent(new CustomEvent("core-engine:toggle-palette"));
    });

    expect(screen.getByText("Command Center Core")).toBeDefined();
    expect(screen.getByPlaceholderText(/Search commands, tools, structural variables.../i)).toBeDefined();
    expect(screen.getByText("Go to Home")).toBeDefined();
  });

  it("should filter the search outputs perfectly against JSON array string components", () => {
    render(<CommandPanel />);

    act(() => {
      window.dispatchEvent(new CustomEvent("core-engine:toggle-palette"));
    });

    const input = screen.getByPlaceholderText(/Search commands, tools, structural variables.../i) as HTMLInputElement;
    act(() => {
      fireEvent.change(input, { target: { value: "source code" } });
    });

    expect(screen.getByText("View source code")).toBeDefined();
    expect(screen.queryByText("Go to Skills")).toBeNull();
  });

  it("should display empty state message when search query finds no results", () => {
    render(<CommandPanel />);

    act(() => {
      window.dispatchEvent(new CustomEvent("core-engine:toggle-palette"));
    });

    const searchInput = screen.getByPlaceholderText(/Search commands, tools, structural variables.../i);
    act(() => {
      fireEvent.change(searchInput, { target: { value: "xyzqwerty123" } });
    });

    expect(screen.getByText("No matching system routes.")).toBeDefined();
  });

  it("should execute system actions and close the panel smoothly upon option click", async () => {
    render(<CommandPanel />);

    act(() => {
      window.dispatchEvent(new CustomEvent("core-engine:toggle-palette"));
    });

    const options = screen.getAllByRole("option");
    expect(options.length).toBeGreaterThan(0);

    // Click the first option row directly to fire the action sequence
    act(() => {
      fireEvent.click(options[0]);
    });

    // The panel automatically dispatches closing sequences upon running commands
    expect(screen.queryByText("Command Center Core")).toBeNull();
  });

  it("should capture the escape keystroke event actions to launch closing sequences", () => {
    render(<CommandPanel />);
    act(() => {
      window.dispatchEvent(new CustomEvent("core-engine:toggle-palette"));
    });

    expect(screen.queryByText("Command Center Core")).not.toBeNull();

    act(() => {
      fireEvent.keyDown(window, { key: "Escape", code: "Escape" });
    });

    expect(screen.queryByText("Command Center Core")).toBeNull();
  });

  it("supports Home and End to move the active command selection", () => {
    render(<CommandPanel />);
    act(() => {
      window.dispatchEvent(new CustomEvent("core-engine:toggle-palette"));
    });

    const options = screen.getAllByRole("option");
    act(() => {
      fireEvent.keyDown(window, { key: "End" });
    });
    expect(options[options.length - 1].getAttribute("aria-selected")).toBe("true");

    act(() => {
      fireEvent.keyDown(window, { key: "Home" });
    });
    expect(options[0].getAttribute("aria-selected")).toBe("true");
  });

  it("runs registered single-key shortcuts when the search field is not focused", () => {
    const showAllProjects = document.createElement("button");
    showAllProjects.dataset.filter = "all";
    const clickSpy = vi.fn();
    showAllProjects.addEventListener("click", clickSpy);
    document.body.appendChild(showAllProjects);

    render(<CommandPanel />);
    act(() => {
      window.dispatchEvent(new CustomEvent("core-engine:toggle-palette"));
    });

    (screen.getByPlaceholderText(/Search commands, tools, structural variables.../i) as HTMLInputElement).blur();
    act(() => {
      fireEvent.keyDown(window, { key: "f", code: "KeyF" });
    });

    expect(clickSpy).toHaveBeenCalledOnce();
    expect(screen.queryByText("Command Center Core")).toBeNull();
    showAllProjects.remove();
  });

  it("runs registered modifier shortcuts while the search field is focused", () => {
    const themeToggle = document.createElement("button");
    themeToggle.id = "theme-toggle";
    const clickSpy = vi.fn();
    themeToggle.addEventListener("click", clickSpy);
    document.body.appendChild(themeToggle);

    render(<CommandPanel />);
    act(() => {
      window.dispatchEvent(new CustomEvent("core-engine:toggle-palette"));
    });

    act(() => {
      fireEvent.keyDown(window, { key: "T", code: "KeyT", altKey: true, shiftKey: true });
    });

    expect(clickSpy).toHaveBeenCalledOnce();
    expect(screen.queryByText("Command Center Core")).toBeNull();
    themeToggle.remove();
  });
});
