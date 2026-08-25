import {
  fireEvent,
  render,
  screen,
  waitFor,
  waitForElementToBeRemoved,
  within,
} from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { gazePrototype, oknoModels } from "@/data/models";
import ForzaExperience from "./ForzaExperience";
import { clampProgress, mapProgressToTime } from "./forzaMotion";

const forza = oknoModels.find((model) => model.slug === "forza");
const kray = oknoModels.find((model) => model.slug === "kray");
const tengo = oknoModels.find((model) => model.slug === "tengo");
const trib = oknoModels.find((model) => model.slug === "trib");
const octapod = oknoModels.find((model) => model.slug === "octapod");

if (!forza || !kray || !tengo || !trib || !octapod) {
  throw new Error("Signature model fixtures are missing");
}

const signatureModels = [forza, kray, gazePrototype, tengo, trib, octapod];

describe("ForzaExperience", () => {
  it("clamps scroll progress before mapping it to the video duration", () => {
    expect(clampProgress(-0.4)).toBe(0);
    expect(clampProgress(1.4)).toBe(1);
    expect(mapProgressToTime(0.5, 8)).toBeCloseTo(3.9896, 3);
    expect(mapProgressToTime(2, 8)).toBeLessThan(8);
  });

  it("presents the Porsche-style Forza story without a process timeline", () => {
    render(<ForzaExperience models={signatureModels} />);

    expect(screen.getByRole("heading", { name: "Forza" })).toBeInTheDocument();
    expect(screen.getByText("Aperture")).toBeInTheDocument();
    expect(screen.getByText("Threshold")).toBeInTheDocument();
    expect(screen.queryByText(/the vault/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/delivery/i)).not.toBeInTheDocument();
  });

  it("opens the specifications, switches variants, and closes accessibly", async () => {
    render(<ForzaExperience models={signatureModels} />);

    fireEvent.click(screen.getByRole("button", { name: "Explore details" }));
    const dialog = screen.getByRole("dialog", { name: "Forza" });
    expect(dialog).toBeInTheDocument();
    expect(dialog.querySelectorAll("[data-bento-card]")).toHaveLength(4);
    expect(within(dialog).getByText("376 sq ft")).toBeInTheDocument();

    const kitchenView = within(dialog).getByRole("tab", { name: /kitchen/i });
    expect(kitchenView).toHaveAttribute("aria-selected", "true");
    expect(within(dialog).getByAltText("Forza kitchen interior")).toBeInTheDocument();

    const bedroomView = within(dialog).getByRole("tab", { name: /bedroom/i });
    fireEvent.click(bedroomView);
    expect(bedroomView).toHaveAttribute("aria-selected", "true");
    expect(within(dialog).getByAltText("Forza bedroom interior")).toBeInTheDocument();

    const oneBedroomTab = screen.getByRole("tab", { name: "1 BHK" });
    fireEvent.click(oneBedroomTab);
    expect(oneBedroomTab).toHaveAttribute("aria-selected", "true");

    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    await waitForElementToBeRemoved(dialog, { timeout: 1_500 });
  });

  it("switches from Forza to the stitched Kray experience", async () => {
    const { container } = render(<ForzaExperience models={signatureModels} />);
    const scrollTo = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => undefined);

    fireEvent.click(screen.getByRole("button", { name: "Kray" }));

    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "auto" });

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Kray" })).toBeInTheDocument();
    });
    expect(screen.getByText("Ascent")).toBeInTheDocument();
    await waitFor(() => {
      expect(
        container.querySelector(
          'source[src="/models/kray/video/kray-360-scroll-1080p-24fps-scrub.mp4"]',
        ),
      ).toBeInTheDocument();
    });
    expect(screen.getByRole("link", { name: /enquire/i })).toHaveAttribute(
      "href",
      "/enquiry?model=kray",
    );

    fireEvent.click(screen.getByRole("button", { name: "Explore details" }));
    const dialog = screen.getByRole("dialog", { name: "Kray" });
    expect(within(dialog).getByRole("tab", { name: /living/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      within(dialog).getByAltText(
        "Kray living room looking through full-height glazing toward the mountains",
      ),
    ).toBeInTheDocument();

    scrollTo.mockRestore();
  });

  it("switches to Gaze and opens its real interior gallery", async () => {
    const { container } = render(<ForzaExperience models={signatureModels} />);
    const scrollTo = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => undefined);

    fireEvent.click(screen.getByRole("button", { name: "Gaze" }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Gaze" })).toBeInTheDocument();
    });
    expect(screen.getByText("Area on request")).toBeInTheDocument();
    expect(screen.getByText("Framed outlook")).toBeInTheDocument();
    expect(
      container.querySelector(
        'source[src="/models/gaze/video/gaze-360-scroll-1080p-24fps-scrub.mp4"]',
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Explore details" }));
    const dialog = screen.getByRole("dialog", { name: "Gaze" });
    expect(within(dialog).getByRole("tab", { name: /bedroom/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      within(dialog).getByAltText(
        "Gaze vaulted bedroom with warm timber ceiling",
      ),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("Price on request")).toBeInTheDocument();

    scrollTo.mockRestore();
  });

  it("switches to the 48 fps Tengo orbit and opens its interior gallery", async () => {
    const { container } = render(<ForzaExperience models={signatureModels} />);
    const scrollTo = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => undefined);

    fireEvent.click(screen.getByRole("button", { name: "Tengo" }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Tengo" })).toBeInTheDocument();
    });
    expect(screen.getByText("Long horizon")).toBeInTheDocument();
    expect(
      container.querySelector(
        'source[src="/models/tengo/video/tengo-360-scroll-1080p-48fps.mp4"]',
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Explore details" }));
    const dialog = screen.getByRole("dialog", { name: "Tengo" });
    expect(within(dialog).getByRole("tab", { name: /living/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      within(dialog).getByAltText(
        "Tengo living room with full-height garden glazing",
      ),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("1,426 sq ft")).toBeInTheDocument();

    scrollTo.mockRestore();
  });

  it("switches to the stitched Trib orbit and opens its real interior gallery", async () => {
    const { container } = render(<ForzaExperience models={signatureModels} />);
    const scrollTo = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => undefined);

    fireEvent.click(screen.getByRole("button", { name: "Trib" }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Trib" })).toBeInTheDocument();
    });
    expect(screen.getByText("A-frame clarity")).toBeInTheDocument();
    expect(
      container.querySelector(
        'source[src="/models/trib/video/trib-360-scroll-1080p-48fps.mp4"]',
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /enquire/i })).toHaveAttribute(
      "href",
      "/enquiry?model=trib",
    );

    fireEvent.click(screen.getByRole("button", { name: "Explore details" }));
    const dialog = screen.getByRole("dialog", { name: "Trib" });
    expect(within(dialog).getByRole("tab", { name: /bedroom/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      within(dialog).getByAltText(
        "Trib bedroom beneath the warm timber A-frame ceiling",
      ),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("436 sq ft")).toBeInTheDocument();

    scrollTo.mockRestore();
  });

  it("switches to the stitched Octapod orbit and opens its exterior gallery", async () => {
    const { container } = render(<ForzaExperience models={signatureModels} />);
    const scrollTo = vi
      .spyOn(window, "scrollTo")
      .mockImplementation(() => undefined);

    fireEvent.click(screen.getByRole("button", { name: "Octapod" }));

    await waitFor(() => {
      expect(screen.getByRole("heading", { name: "Octapod" })).toBeInTheDocument();
    });
    expect(screen.getByText("Eight-sided calm")).toBeInTheDocument();
    expect(
      container.querySelector(
        'source[src="/models/octapod/video/octapod-360-scroll-1080p-24fps-scrub.mp4"]',
      ),
    ).toBeInTheDocument();
    expect(
      container.querySelector(
        'section[aria-label="Octapod scroll-controlled 360 degree experience"]',
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /enquire/i })).toHaveAttribute(
      "href",
      "/enquiry?model=octapod",
    );

    fireEvent.click(screen.getByRole("button", { name: "Explore details" }));
    const dialog = screen.getByRole("dialog", { name: "Octapod" });
    expect(
      within(dialog).getByRole("region", { name: "Octapod gallery" }),
    ).toBeInTheDocument();
    expect(within(dialog).getByRole("tab", { name: /bedroom/i })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(
      within(dialog).getByAltText(
        "Octapod timber-lined bedroom with warm afternoon light",
      ),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("300 sq ft")).toBeInTheDocument();

    scrollTo.mockRestore();
  });
});
