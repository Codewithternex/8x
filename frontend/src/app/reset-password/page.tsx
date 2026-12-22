import type { Metadata } from "next";
import { AuthenticationPage } from "@/components/auth-pages";

export const metadata: Metadata = {
  title: "Reset password",
  description: "Reset or recover your Neon Cinema account password.",
};

export default function ResetPasswordPage() {
  return <AuthenticationPage mode="reset" />;
}
