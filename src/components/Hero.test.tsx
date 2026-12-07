import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { RESUME_PDF_FILE } from "../core/config";
import HeroSection from "./Hero";

describe("Hero React component check", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders the full hero headline and accent span", () => {
    render(<HeroSection />);

    const heading = screen.getByRole("heading", { level: 1 });

    expect(heading.textContent).toBe("I build digital experiences that feel effortless.");
    expect(heading.id).toBe("hero-title");

    const accentSpan = screen.getByText("digital experiences");
    expect(accentSpan.classList.contains("accent-text")).toBe(true);
    expect(accentSpan.classList.contains("hero-accent-text")).toBe(true);
  });

  it("check if the hero eyebrow exists and check its classname", () => {
    render(<HeroSection />);

    const heroEyebrow = screen.getByText("FRONTEND DEVELOPER");

    expect(heroEyebrow).toBeDefined();
    expect(heroEyebrow.classList.contains("eyebrow")).toBe(true);
  });

  it("check the two main buttons and its href attributes", () => {
    render(<HeroSection />);

    const viewWorkBtn = screen.getByRole("link", { name: "View my work" });
    const letsTalkBtn = screen.getByRole("link", { name: "Let\u2019s talk" });

    expect(viewWorkBtn).toBeDefined();
    // expect(viewWorkBtn.role).toBe("link");
    expect(viewWorkBtn.getAttribute("href")).toBe("#work");
    expect(letsTalkBtn).toBeDefined();
    expect(letsTalkBtn.getAttribute("href")).toBe("#contact");
  });

  it("renders resume view and download actions pointing to the portfolio PDF", () => {
    render(<HeroSection />);

    const viewResume = screen.getByRole("link", { name: "View resume" });
    const downloadResume = screen.getByRole("link", { name: "Download resume" });

    expect(viewResume.getAttribute("href")).toContain(RESUME_PDF_FILE);
    expect(viewResume.getAttribute("target")).toBe("_blank");
    expect(viewResume.getAttribute("rel")).toContain("noopener");
    expect(downloadResume.getAttribute("href")).toBe(viewResume.getAttribute("href"));
    expect(downloadResume.getAttribute("download")).toBe("Rayyan_Ahmed_CV.pdf");
  });

  it("render the scroll indicator link with the right destination and text", () => {
    render(<HeroSection />);

    const scrollLink = screen.getByRole("link", { name: /scroll to projects/i });

    expect(scrollLink.textContent).toBe("Scroll");
    expect(scrollLink.getAttribute("href")).toBe("#work");
  });
});
