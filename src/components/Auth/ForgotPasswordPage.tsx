"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Paper,
  Title,
  Text,
  TextInput,
  Stack,
  Button,
  Container,
  Box,
  Loader,
  Anchor,
  MantineProvider,
  createTheme,
} from "@mantine/core";
import { useToast } from "@/hooks/use-toast";
import { authApi } from "@/api";
import { isValidEmail } from "@/utils/emailValidation";

const authLightTheme = createTheme({
  primaryColor: "dark",
});

export default function ForgotPasswordPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [errors, setErrors] = useState<{ email?: string }>({});

  const validateForm = () => {
    const newErrors: { email?: string } = {};

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setIsLoading(true);
      await authApi.forgotPassword({ email });

      setEmailSent(true);
      toast.success("Email Sent", {
        description: "Please check your email for password reset instructions.",
      });
    } catch (error) {
      let errorMessage = "Failed to send reset email";
      if (error instanceof Error) {
        errorMessage = error.message;
      }

      toast.error("Request Failed", {
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <MantineProvider forceColorScheme="light" theme={authLightTheme}>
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
            {emailSent ? (
              <Stack gap="xl">
                <Stack gap="xs" align="center">
                  <Title order={2} ta="center" c="#111827">
                    Check Your Email
                  </Title>
                  <Text size="sm" c="dimmed" ta="center">
                    We&apos;ve sent password reset instructions to{" "}
                    <strong>{email}</strong>
                  </Text>
                  <Text size="sm" c="dimmed" ta="center">
                    Please check your inbox and follow the link to reset your
                    password.
                  </Text>
                </Stack>

                <Button
                  fullWidth
                  variant="outline"
                  color="#111827"
                  onClick={() => router.push("/business/login")}
                  style={{
                    borderRadius: "7px",
                  }}
                >
                  Back to Login
                </Button>
              </Stack>
            ) : (
              <Stack gap="xl">
                <Stack gap="xs" align="center">
                  <Title order={2} ta="center" c="#111827">
                    Forgot Password?
                  </Title>
                  <Text size="sm" c="dimmed" ta="center">
                    Enter your email address and we&apos;ll send you
                    instructions to reset your password
                  </Text>
                </Stack>

                <form onSubmit={handleSubmit}>
                  <Stack gap="md">
                    <TextInput
                      label="Email"
                      placeholder="Enter your email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      error={errors.email}
                      autoComplete="email"
                      disabled={isLoading}
                    />

                    <Button
                      fullWidth
                      color="#111827"
                      size="md"
                      mt="md"
                      type="submit"
                      disabled={isLoading}
                      leftSection={isLoading ? <Loader size={16} /> : null}
                      style={{
                        opacity: isLoading ? 0.7 : 1,
                        backgroundColor: "#111827",
                        borderColor: "#111827",
                        color: "#ffffff",
                        borderRadius: "7px",
                      }}
                    >
                      {isLoading ? "Sending..." : "Send Reset Instructions"}
                    </Button>
                  </Stack>
                </form>

                <Stack gap="xs" align="center">
                  <Anchor
                    component="button"
                    type="button"
                    c="dimmed"
                    size="sm"
                    onClick={() => router.push("/business/login")}
                    style={{
                      textDecoration: "none",
                      cursor: "pointer",
                    }}
                  >
                    Back to Login
                  </Anchor>
                </Stack>
              </Stack>
            )}
          </Paper>
        </Container>
      </Box>
    </MantineProvider>
  );
}
