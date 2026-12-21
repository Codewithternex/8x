import { describe, expect, it } from "vitest";
import { mockGenerationProvider } from "./mock-provider";

describe("mock generation provider", () => {
  it("returns the requested number of clearly marked image previews", async () => {
    const outputs = await mockGenerationProvider.generateImage({
      prompt: "A violet observatory above an alien ocean",
      negativePrompt: "",
      style: "Cinematic",
      ratio: "16:9",
      count: 2,
      quality: "High",
      seed: "",
    });

    expect(outputs).toHaveLength(2);
    expect(outputs.every((output) => output.kind === "image" && output.isMock)).toBe(true);
    expect(outputs.every((output) => output.url.startsWith("/assets/"))).toBe(true);
  });

  it("returns a marked sample video preview", async () => {
    const [output] = await mockGenerationProvider.generateVideo({
      prompt: "A city glowing in the rain",
      negativePrompt: "",
      motionPreset: "Smooth Tracking",
      ratio: "16:9",
      duration: 5,
    });

    expect(output.kind).toBe("video");
    expect(output.isMock).toBe(true);
    expect(output.url.endsWith(".mp4")).toBe(true);
    expect(output.posterUrl).toContain("video-poster-small.webp");
  });

  it("rejects requests without a prompt", async () => {
    await expect(
      mockGenerationProvider.generateImage({
        prompt: "  ",
        negativePrompt: "",
        style: "Cinematic",
        ratio: "1:1",
        count: 1,
        quality: "Standard",
        seed: "",
      }),
    ).rejects.toThrow("Add a prompt before requesting a preview.");
  });
});
