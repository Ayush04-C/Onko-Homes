import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ModelsEntry from "./ModelsEntry";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe("ModelsEntry", () => {
  it("presents two clear, navigable ownership paths", () => {
    render(<ModelsEntry />);

    expect(
      screen.getByRole("heading", { name: "Two ways to own one." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /enter the signature collection/i }),
    ).toHaveAttribute("href", "/models/signature");
    expect(
      screen.getByRole("link", { name: /begin a bespoke home/i }),
    ).toHaveAttribute("href", "/models/bespoke");
  });

  it("identifies Models as the active primary destination", () => {
    render(<ModelsEntry />);

    expect(screen.getByRole("link", { name: "Models" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("opens and closes the compact navigation menu", () => {
    render(<ModelsEntry />);

    const menuButton = screen.getByRole("button", { name: "Open menu" });
    fireEvent.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("dialog", { name: "Site navigation" }),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close menu" }));
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});
