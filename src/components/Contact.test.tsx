import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen, fireEvent, act, cleanup } from "@testing-library/react";
import Contact from "./Contact.tsx";

describe("Components — Contact Form", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it("should display all our form boxes on the screen", () => {
    render(<Contact />);

    expect(screen.getByLabelText("Name")).toBeDefined();
    expect(screen.getByLabelText("Email")).toBeDefined();
    expect(screen.getByLabelText("Message")).toBeDefined();
    expect(screen.getByRole("button", { name: /Send my message/i })).toBeDefined();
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

  it("should process submissions successfully when inputs are valid", async () => {
    vi.stubEnv("VITE_WEB3FORMS_KEY", "test-web3forms-key");

    const fetchSpy = vi.fn(() =>
      Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve({ success: true }),
      }),
    );
    vi.stubGlobal("fetch", fetchSpy);

    render(<Contact />);

    // Simulate a human taking 2.5 seconds to type
    act(() => {
      vi.advanceTimersByTime(2500);
    });

    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Rayyan Ahmed" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "rayyan@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), {
      target: { value: "Let's build an elite high-performance app bro!" },
    });

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Send my message/i }));
    });

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    const statusMessage = screen.getByText("Thanks. Your message is on its way.");
    expect(statusMessage.getAttribute("role")).toBe("status");
  });

  it("should fall back to a mailto draft when VITE_WEB3FORMS_KEY is missing", async () => {
    vi.stubEnv("VITE_WEB3FORMS_KEY", "");

    const mockLocation = { ...window.location, href: "" };
    vi.stubGlobal("location", mockLocation);

    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    render(<Contact />);

    // Simulate a human taking 2.5 seconds to type
    act(() => {
      vi.advanceTimersByTime(2500);
    });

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

  it("should silently trap bots filling the honeypot or submitting too fast", async () => {
    vi.stubEnv("VITE_WEB3FORMS_KEY", "test-web3forms-key");

    const fetchSpy = vi.fn();
    vi.stubGlobal("fetch", fetchSpy);

    render(<Contact />);

    // Fill normal fields + honeypot field immediately (< 2000ms)
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Spam Bot" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "bot@spam.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Buy cheap SEO!" } });
    fireEvent.change(screen.getByLabelText("Website"), { target: { value: "https://spam.com" } });

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: /Send my message/i }));
    });

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(screen.getByText("Thanks. Your message is on its way.")).toBeDefined();
  });

  it("should copy the email to the clipboard and change button text on click", async () => {
    const mockWriteText = vi.fn(() => Promise.resolve());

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

    expect(mockWriteText).toHaveBeenCalled();
    expect(copyButton.textContent).toBe("Copied");

    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(copyButton.textContent).toBe("Copy");
  });

  it("should enforce maxLength limits on all form inputs", () => {
    render(<Contact />);

    expect((screen.getByLabelText("Name") as HTMLInputElement).maxLength).toBe(100);
    expect((screen.getByLabelText("Email") as HTMLInputElement).maxLength).toBe(254);
    expect((screen.getByLabelText("Message") as HTMLTextAreaElement).maxLength).toBe(500);
  });
});
