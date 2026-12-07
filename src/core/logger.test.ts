import { afterEach, describe, expect, it, vi } from "vitest";
import { printConsoleWelcome, warn } from "./logger";

describe("console logging", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("prints a styled welcome with portfolio and GitHub links", () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);

    printConsoleWelcome();

    expect(info).toHaveBeenCalledTimes(2);
    expect(info.mock.calls[0]?.[0]).toContain("RAYYAN AHMED");
    expect(info.mock.calls[0]?.[2]).toContain("linear-gradient");
    expect(info.mock.calls[1]?.[3]).toBe("https://github.com/Rayyan-ahmed-coder");
  });

  it("does not add an empty console argument when a warning has no details", () => {
    const warning = vi.spyOn(console, "warn").mockImplementation(() => undefined);

    warn("contact", "Submission rejected");

    expect(warning).toHaveBeenCalledWith(
      "%cPORTFOLIO%c",
      expect.any(String),
      expect.any(String),
      "[contact] Submission rejected",
    );
  });
});
