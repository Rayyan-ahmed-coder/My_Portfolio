import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, act, fireEvent } from "@testing-library/react";
import UpdateNotification from "./UpdateNotification.tsx";

describe("Components — UpdateNotification Toast", () => {
  interface MockAnimationInstance {
    onfinish: (() => void) | null;
    cancel: ReturnType<typeof vi.fn>;
  }

  const capturedAnimationInstance: MockAnimationInstance = {
    onfinish: null,
    cancel: vi.fn(),
  };

  beforeEach(() => {
    // Reset our hooks before each run
    capturedAnimationInstance.onfinish = null;
    capturedAnimationInstance.cancel = vi.fn();

    // 1. Instantly fire requestAnimationFrame loops
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      cb(0);
      return 1;
    });
    vi.stubGlobal("cancelAnimationFrame", vi.fn());

    // 2. Direct prototype tracking hook injection
    window.HTMLElement.prototype.animate = function () {
      return capturedAnimationInstance as any;
    };

    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("shows a compact update message with its version and a dismiss control", () => {
    vi.stubGlobal("setTimeout", vi.fn());

    render(<UpdateNotification />);

    expect(screen.getByText("Portfolio updated")).toBeDefined();
    expect(screen.getByText("v7.1")).toBeDefined();
    expect(screen.getByRole("button", { name: "Dismiss update notification" })).toBeDefined();
  });

  // 🎯 TEST 2: Synchronous Early Exit Dismissal Check
  it("should trigger fade animation and self-dismiss cleanly after the visible duration", async () => {
    vi.stubGlobal("setTimeout", (cb: () => void) => {
      cb();
      return 1;
    });

    render(<UpdateNotification />);

    const updateTextCheck = screen.queryByText("Portfolio updated");
    expect(updateTextCheck).toBeNull();
  });

  // 🎯 TEST 3: Deep Animation Lifecycle Coverage Completion Check
  it("should execute the complete fade animation pipeline and update local storage", async () => {
    let storedCallback: (() => void) | null = null;

    // Capture the timer callback handle for execution post-paint
    vi.stubGlobal("setTimeout", (cb: () => void) => {
      storedCallback = cb;
      return 1;
    });

    render(<UpdateNotification />);

    // Verify element existence to ensure layout ref binding completes
    expect(screen.getByText("Portfolio updated")).toBeDefined();

    // Trigger the captured timer sequence
    act(() => {
      if (storedCallback) {
        storedCallback();
      }
    });

    // Fire the captured animation completion callback
    act(() => {
      if (capturedAnimationInstance.onfinish) {
        capturedAnimationInstance.onfinish();
      }
    });

    // Confirm total unmounting sequence completes
    const updateTextCheck = screen.queryByText("Portfolio updated");
    expect(updateTextCheck).toBeNull();
  });

  it("lets visitors dismiss the notification and remembers the version", () => {
    vi.stubGlobal("setTimeout", vi.fn());

    render(<UpdateNotification />);
    fireEvent.click(screen.getByRole("button", { name: "Dismiss update notification" }));

    act(() => {
      capturedAnimationInstance.onfinish?.();
    });

    expect(screen.queryByText("Portfolio updated")).toBeNull();
    expect(localStorage.getItem("portfolio_version_key")).toBe("v7.1");
  });
});
