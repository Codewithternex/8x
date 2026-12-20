import type { Metadata } from "next";
import { AuthenticationPage } from "@/components/auth-pages";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Neon Cinema creative studio.",
};

export default function LoginPage() {
  return <AuthenticationPage mode="login" />;
}
