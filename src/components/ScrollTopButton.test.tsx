import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ScrollTopButton from "./ScrollTopButton";

describe("Scroll Top Button component check", () => {
  it("check the scroll top button's text, title, class and id to be correct", () => {
    render(<ScrollTopButton />);

    const scrollTopButton = screen.getByRole("button", { name: "Scroll to top" });

    expect(scrollTopButton).toBeDefined();
    expect(scrollTopButton.textContent).toBe("↑");
    expect(scrollTopButton.title).toBe("Scroll to top");
    expect(scrollTopButton.classList.contains("scroll-top")).toBe(true);
    expect(scrollTopButton.id).toBe("scroll-top");
  });
});
