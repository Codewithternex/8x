import type { Metadata } from "next";
import { CreationsLibrary } from "@/components/creations-library";

export const metadata: Metadata = {
  title: "My Creations",
  description: "Browse and manage your locally saved Neon Cinema creations.",
};

export default function CreationsPage() {
  return <CreationsLibrary />;
}
