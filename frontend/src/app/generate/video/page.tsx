import type { Metadata } from "next";
import { VideoGenerator } from "@/components/video-generator";

export const metadata: Metadata = {
  title: "Video Studio",
  description: "Prepare cinematic AI video creation briefs in Neon Cinema.",
};

export default function GenerateVideoPage() {
  return <VideoGenerator />;
}
