import type { Metadata } from "next";
import { SettingsPage } from "@/components/settings-page";

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your local Neon Cinema workspace preferences.",
};

export default function SettingsPageRoute() {
  return <SettingsPage />;
}
