"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Button,
  Divider,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { GoogleOAuthProvider, useGoogleLogin } from "@react-oauth/google";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isValidEmail } from "@/utils/emailValidation";

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

function LoginForm() {
  const router = useRouter();
  const { toast } = useToast();
  const { login, googleSignIn, isAuthenticated, isLoading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isAuthenticated) router.push("/dashboard");
  }, [isAuthenticated, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(email)) {
      toast.error("Please enter a valid email");
      return;
    }
    try {
      await login({ email, password });
      router.push("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    }
  };

  const googleLogin = useGoogleLogin({
    flow: "auth-code",
    onSuccess: async (codeResponse) => {
      try {
        await googleSignIn({
          google_code: codeResponse.code,
          redirect_uri: window.location.origin,
        });
        router.push("/dashboard");
      } catch (err) {
        toast.error(
          err instanceof Error ? err.message : "Google sign-in failed",
        );
      }
    },
    onError: () => toast.error("Google sign-in failed"),
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Paper withBorder shadow="sm" radius="md" p="xl" className="w-full max-w-md">
        <Stack gap="md">
          <div>
            <Title order={2}>Welcome back</Title>
            <Text size="sm" c="dimmed">
              Sign in to your account
            </Text>
          </div>

          <form onSubmit={handleSubmit}>
            <Stack gap="sm">
              <TextInput
                label="Email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
                required
              />
              <PasswordInput
                label="Password"
                placeholder="Your password"
                value={password}
                onChange={(e) => setPassword(e.currentTarget.value)}
                required
              />
              <div className="text-right">
                <Link href="/forgot-password" className="text-sm text-blue-600">
                  Forgot password?
                </Link>
              </div>
              <Button type="submit" fullWidth loading={isLoading}>
                Sign in
              </Button>
            </Stack>
          </form>

          {GOOGLE_CLIENT_ID && (
            <>
              <Divider label="or" labelPosition="center" />
              <Button
                variant="default"
                fullWidth
                onClick={() => googleLogin()}
              >
                Continue with Google
              </Button>
            </>
          )}
        </Stack>
      </Paper>
    </div>
  );
}

export default function LoginPage() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <LoginForm />
    </GoogleOAuthProvider>
  );
}
