import type { Metadata } from "next";
import { ImageGenerator } from "@/components/image-generator";

export const metadata: Metadata = {
  title: "Image Studio",
  description: "Prepare cinematic AI image creation briefs in Neon Cinema.",
};

export default function GenerateImagePage() {
  return <ImageGenerator />;
}
