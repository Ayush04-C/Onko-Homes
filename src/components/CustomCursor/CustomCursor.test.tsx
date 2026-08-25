import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import CustomCursor from "./CustomCursor";

vi.mock("next/navigation", () => ({
  usePathname: () => "/models",
}));

describe("CustomCursor", () => {
  it("uses the native pointer throughout the Models experience", () => {
    const { container } = render(<CustomCursor />);

    expect(container).toBeEmptyDOMElement();
    expect(document.body.style.cursor).toBe("");
  });
});
