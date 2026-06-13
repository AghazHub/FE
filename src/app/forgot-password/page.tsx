import type { Metadata } from "next";
import ForgotPasswordPage from "@/components/Auth/ForgotPasswordPage";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your App account password.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/forgot-password" },
};

export default function ForgotPassword() {
  return <ForgotPasswordPage />;
}
