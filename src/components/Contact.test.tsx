import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, act, cleanup } from "@testing-library/react";
import Contact from "./Contact.tsx";

describe("Components — Contact Form", () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("should display all our form boxes on the screen", () => {
    render(<Contact />);

    const nameInput = screen.getByLabelText("Name");
    const emailInput = screen.getByLabelText("Email");
    const messageInput = screen.getByLabelText("Message");
    const submitButton = screen.getByRole("button", { name: /Send my message/i });

    expect(nameInput).toBeDefined();
    expect(emailInput).toBeDefined();
    expect(messageInput).toBeDefined();
    expect(submitButton).toBeDefined();
  });

  it("should show warning messages when submitting an empty form", () => {
    render(<Contact />);

    const nameInput = screen.getByLabelText("Name") as HTMLInputElement;
    const emailInput = screen.getByLabelText("Email") as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: /Send my message/i });

    act(() => {
      fireEvent.click(submitButton);
    });

    expect(nameInput.checkValidity()).toBe(false);
    expect(emailInput.checkValidity()).toBe(false);
  });

  // Web3Forms API submission when VITE_WEB3FORMS_KEY exists
  it("should process submissions successfully when inputs are valid", async () => {
    vi.stubEnv("VITE_WEB3FORMS_KEY", "test-web3forms-key");

    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          status: 200,
          json: () => Promise.resolve({ success: true }),
        }),
      ),
    );

    render(<Contact />);

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Rayyan Ahmed" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "rayyan@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "Let's build an elite high-performance app bro!" },
    });

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Send my message/i }));
    });

    const statusMessage = screen.getByText("Thanks. Your message is on its way.");
    expect(statusMessage.getAttribute("role")).toBe("status");
  });

  it("should fall back to a mailto draft when VITE_WEB3FORMS_KEY is missing", async () => {
    vi.stubEnv("VITE_WEB3FORMS_KEY", "");

    // Stub window.location so jsdom doesn't throw a navigation error and we can inspect href
    const mockLocation = { ...window.location, href: "" };
    vi.stubGlobal("location", mockLocation);

    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    render(<Contact />);

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Rayyan Ahmed" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "rayyan@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Testing fallback!" } });

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Send my message/i }));
    });

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(mockLocation.href).toContain("mailto:");
    expect(mockLocation.href).toContain("subject=Portfolio%20inquiry%20from%20Rayyan%20Ahmed");

    const statusMessage = screen.getByText(/Your email app should open with a draft./i);
    expect(statusMessage.getAttribute("role")).toBe("status");
  });

  it("should copy the email to the clipboard and change button text on click", async () => {
    // Mock out the clipboard AND the secure context flag to align with your code guards
    const mockWriteText = vi.fn(() => Promise.resolve());
    vi.useFakeTimers(); // Intercepts setTimeout so we can fast-forward time instantly!

    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: mockWriteText },
      writable: true,
      configurable: true,
    });

    Object.defineProperty(window, "isSecureContext", {
      value: true,
      writable: true,
      configurable: true,
    });

    render(<Contact />);
    const copyButton = screen.getByRole("button", { name: /Copy/i });
    expect(copyButton.textContent).toBe("Copy");

    await act(async () => {
      fireEvent.click(copyButton);
    });

    // Verify your clipboard engine was called with your exact code path!
    expect(mockWriteText).toHaveBeenCalled();

    // Check that your text state dynamically changed to your success check mark!
    expect(copyButton.textContent).toBe("Copied");

    // Fast-forward your 2000ms custom timeout macro task to test the reset loop!
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    // Check that your button gracefully reset its text back to standard values
    expect(copyButton.textContent).toBe("Copy");

    vi.useRealTimers(); // Restore global clocks back to standard
  });
});
