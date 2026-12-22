import type { Metadata } from "next";
import { AuthenticationPage } from "@/components/auth-pages";

export const metadata: Metadata = {
  title: "Create account",
  description: "Create a Neon Cinema account and enter the creative studio.",
};

export default function SignupPage() {
  return <AuthenticationPage mode="signup" />;
}
