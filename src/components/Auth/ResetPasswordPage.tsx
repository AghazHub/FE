"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Paper,
  Title,
  Text,
  PasswordInput,
  Stack,
  Button,
  Container,
  Box,
  Loader,
  Alert,
} from "@mantine/core";
import { useToast } from "@/hooks/use-toast";
import { authApi } from "@/api";
import { useAuth } from "@/hooks/useAuth";

export default function ResetPasswordPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { logout } = useAuth();
  const [isVerifying, setIsVerifying] = useState(true);
  const [verifiedToken, setVerifiedToken] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{
    password?: string;
    confirmPassword?: string;
  }>({});
  const [verificationError, setVerificationError] = useState<string | null>(
    null
  );

  // Logout user on mount
  useEffect(() => {
    logout();
  }, [logout]);

  // Verify token on mount
  useEffect(() => {
    const verifyToken = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setVerificationError("No reset token provided");
        setIsVerifying(false);
        return;
      }

      try {
        const response = await authApi.verifyResetToken({ token });
        setVerifiedToken(response.token);
      } catch (error) {
        let errorMessage = "Invalid or expired reset link";
        if (error instanceof Error) {
          errorMessage = error.message;
        }
        setVerificationError(errorMessage);
      } finally {
        setIsVerifying(false);
      }
    };

    verifyToken();
  }, [searchParams]);

  const validateForm = () => {
    const newErrors: { password?: string; confirmPassword?: string } = {};

    if (!password) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !verifiedToken) {
      return;
    }

    try {
      setIsLoading(true);
      await authApi.resetPassword({
        token: verifiedToken,
        password,
      });

      toast.success("Password Reset Successful", {
        description: "Your password has been reset. Please log in.",
      });

      // Redirect to login page
      router.push("/business/login");
    } catch (error) {
      let errorMessage = "Failed to reset password";
      if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error("Reset Failed", {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isVerifying) {
    return (
      <Box
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "transparent",
          padding: "1rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Container
          size="xs"
          style={{
            width: "100%",
            maxWidth: "500px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Paper
            shadow="lg"
            p={{ base: "md", sm: "xl" }}
            radius="md"
            withBorder
            style={{
              width: "100%",
            }}
          >
            <Stack gap="xl" align="center">
              <Loader size={40} />
              <Text size="sm" c="dimmed" ta="center">
                Verifying reset link...
              </Text>
            </Stack>
          </Paper>
        </Container>
      </Box>
    );
  }

  if (verificationError) {
    return (
      <Box
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "transparent",
          padding: "1rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Container
          size="xs"
          style={{
            width: "100%",
            maxWidth: "500px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <Paper
            shadow="lg"
            p={{ base: "md", sm: "xl" }}
            radius="md"
            withBorder
            style={{
              width: "100%",
            }}
          >
            <Stack gap="xl">
              <Stack gap="xs" align="center">
                <Title order={2} ta="center" c="red">
                  Invalid Reset Link
                </Title>
              </Stack>

              <Alert color="red" variant="light">
                {verificationError}
              </Alert>

              <Button
                fullWidth
                color="brand"
                onClick={() => router.push("/forgot-password")}
                style={{
                  borderRadius: "7px",
                }}
              >
                Request New Reset Link
              </Button>

              <Button
                fullWidth
                variant="outline"
                color="brand"
                onClick={() => router.push("/business/login")}
                style={{
                  borderRadius: "7px",
                }}
              >
                Back to Login
              </Button>
            </Stack>
          </Paper>
        </Container>
      </Box>
    );
  }

  return (
    <Box
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
        padding: "1rem",
        position: "relative",
        zIndex: 1,
      }}
    >
      <Container
        size="xs"
        style={{
          width: "100%",
          maxWidth: "500px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Paper
          shadow="lg"
          p={{ base: "md", sm: "xl" }}
          radius="md"
          withBorder
          style={{
            width: "100%",
          }}
        >
          <Stack gap="xl">
            <Stack gap="xs" align="center">
              <Title order={2} ta="center" c="brand">
                Reset Your Password
              </Title>
              <Text size="sm" c="dimmed" ta="center">
                Enter your new password below
              </Text>
            </Stack>

            <form onSubmit={handleSubmit}>
              <Stack gap="md">
                <PasswordInput
                  label="New Password"
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors((prev) => ({ ...prev, password: undefined }));
                    }
                  }}
                  error={errors.password}
                  autoComplete="new-password"
                  disabled={isLoading}
                />

                <PasswordInput
                  label="Confirm Password"
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) {
                      setErrors((prev) => ({
                        ...prev,
                        confirmPassword: undefined,
                      }));
                    }
                  }}
                  error={errors.confirmPassword}
                  autoComplete="new-password"
                  disabled={isLoading}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSubmit(e);
                    }
                  }}
                />

                <Button
                  fullWidth
                  color="brand"
                  size="md"
                  mt="md"
                  type="submit"
                  disabled={isLoading}
                  leftSection={isLoading ? <Loader size={16} /> : null}
                  style={{
                    opacity: isLoading ? 0.7 : 1,
                    backgroundColor: isLoading
                      ? "var(--brand-color)"
                      : undefined,
                    borderColor: isLoading ? "var(--brand-color)" : undefined,
                    borderRadius: "7px",
                  }}
                >
                  {isLoading ? "Resetting..." : "Reset Password"}
                </Button>
              </Stack>
            </form>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
