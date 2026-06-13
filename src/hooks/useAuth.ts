import { useState } from "react";
import { useAuthStore } from "../stores/authStore";
import {
  authApi,
  LoginRequest,
  ForgotPasswordRequest,
  VerifyResetTokenRequest,
  ResetPasswordRequest,
  SignupRequest,
} from "@/api";

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    login: setToken,
    setUser,
    logout,
    token,
    user,
    isAuthenticated,
  } = useAuthStore();

  const login = async (credentials: LoginRequest) => {
    try {
      setIsLoading(true);
      setError(null);
      const loginResponse = await authApi.login(credentials);
      setToken(loginResponse.token);
      const userProfile = await authApi.getCurrentUser(loginResponse.token);
      setUser(userProfile as never);
      return { token: loginResponse.token, user: userProfile };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Login failed";
      setError(errorMessage);
      logout();
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const googleSignIn = async (data: {
    google_code: string;
    redirect_uri: string;
  }) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await authApi.googleSignIn(data);
      setToken(response.token);
      const userProfile = await authApi.getCurrentUser(response.token);
      setUser(userProfile as never);
      return { token: response.token, user: userProfile };
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Google sign-in failed";
      setError(errorMessage);
      logout();
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (data: SignupRequest) => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await authApi.signup(data);
      setToken(response.token);
      const userProfile = await authApi.getCurrentUser(response.token);
      setUser(userProfile as never);
      return { token: response.token, user: userProfile };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Signup failed";
      setError(errorMessage);
      logout();
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPassword = async (data: ForgotPasswordRequest) => {
    try {
      setIsLoading(true);
      setError(null);
      await authApi.forgotPassword(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to send reset email";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyResetToken = async (data: VerifyResetTokenRequest) => {
    try {
      setIsLoading(true);
      setError(null);
      return await authApi.verifyResetToken(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Invalid or expired token";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const resetPassword = async (data: ResetPasswordRequest) => {
    try {
      setIsLoading(true);
      setError(null);
      await authApi.resetPassword(data);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to reset password";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    login,
    googleSignIn,
    signup,
    logout,
    forgotPassword,
    verifyResetToken,
    resetPassword,
    isLoading,
    error,
    token,
    user,
    isAuthenticated,
  };
};
