import type { Metadata } from "next";
import LoginPage from "@/components/Auth/LoginPage";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your account.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/login" },
};

export default function Login() {
  return <LoginPage />;
}
