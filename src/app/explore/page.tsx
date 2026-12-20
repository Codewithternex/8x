import type { Metadata } from "next";
import { ExploreGallery } from "@/components/explore-gallery";

export const metadata: Metadata = {
  title: "Explore",
  description: "Explore curated cinematic artwork and video worlds.",
};

export default function ExplorePage() {
  return <ExploreGallery />;
}
