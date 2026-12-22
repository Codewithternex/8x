import { mockImageAssets, mockVideoAssets, mockVideoPoster } from "./mock-data";
import type {
  GenerationOutput,
  GenerationProvider,
  ImageGenerationRequest,
  VideoGenerationRequest,
} from "./types";

const mockResponseDelay = 350;

function assetUrl(filename: string) {
  return `/assets/${encodeURIComponent(filename)}`;
}

function promptHash(prompt: string) {
  return Array.from(prompt).reduce(
    (hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0,
    7,
  );
}

function waitForMockResponse() {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, mockResponseDelay);
  });
}

function requirePrompt(prompt: string) {
  if (!prompt.trim()) {
    throw new Error("Add a prompt before requesting a preview.");
  }
}

function createOutput(
  kind: GenerationOutput["kind"],
  asset: { title: string; filename: string },
  prompt: string,
  category: string,
  index: number,
  posterUrl?: string,
): GenerationOutput {
  return {
    id: `mock-${kind}-${Date.now()}-${index}`,
    kind,
    title: asset.title,
    category,
    url: assetUrl(asset.filename),
    ...(posterUrl ? { posterUrl: assetUrl(posterUrl) } : {}),
    prompt,
    isMock: true,
  };
}

export const mockGenerationProvider: GenerationProvider = {
  mode: "mock",
  async generateImage(request: ImageGenerationRequest) {
    requirePrompt(request.prompt);
    await waitForMockResponse();

    const firstAsset = promptHash(`${request.prompt}:${request.seed}`) % mockImageAssets.length;
    const count = Math.max(1, Math.min(Math.floor(request.count), mockImageAssets.length));

    return Array.from({ length: count }, (_, index) => {
      const asset = mockImageAssets[(firstAsset + index) % mockImageAssets.length];
      return createOutput(
        "image",
        asset,
        request.prompt.trim(),
        `${request.style} · Mock preview`,
        index,
      );
    });
  },

  async generateVideo(request: VideoGenerationRequest) {
    requirePrompt(request.prompt);
    await waitForMockResponse();

    const asset = mockVideoAssets[promptHash(request.prompt) % mockVideoAssets.length];
    return [
      createOutput(
        "video",
        asset,
        request.prompt.trim(),
        `${request.motionPreset} · Mock preview`,
        0,
        mockVideoPoster,
      ),
    ];
  },
};
