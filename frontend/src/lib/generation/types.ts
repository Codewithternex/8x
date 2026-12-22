export type ImageGenerationRequest = {
  prompt: string;
  negativePrompt: string;
  style: string;
  ratio: string;
  count: number;
  quality: string;
  seed: string;
};

export type VideoGenerationRequest = {
  prompt: string;
  negativePrompt: string;
  motionPreset: string;
  ratio: string;
  duration: number;
};

export type GenerationOutput = {
  id: string;
  kind: "image" | "video";
  title: string;
  category: string;
  url: string;
  posterUrl?: string;
  prompt: string;
  isMock: boolean;
};

export interface GenerationProvider {
  readonly mode: "mock" | "live";
  generateImage(request: ImageGenerationRequest): Promise<GenerationOutput[]>;
  generateVideo(request: VideoGenerationRequest): Promise<GenerationOutput[]>;
}
