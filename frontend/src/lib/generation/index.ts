import { mockGenerationProvider } from "./mock-provider";

export const generationProvider = mockGenerationProvider;

export type {
  GenerationOutput,
  GenerationProvider,
  ImageGenerationRequest,
  VideoGenerationRequest,
} from "./types";
