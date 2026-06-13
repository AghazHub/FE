// api/services/auth.service.ts

import {
  API_BASE_URL,
  defaultHeaders,
  getAuthHeaders,
  NEXT_PUBLIC_AUTH_SERVICE_BASE_URL,
} from "../config";
import {
  LoginRequest,
  LoginResponse,
  UserProfile,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  VerifyResetTokenRequest,
  VerifyResetTokenResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  CreatorLoginRequest,
  CreatorLoginResponse,
  CreatorLoginVerifyRequest,
  CreatorLoginVerifyResponse,
  CreatorProfile,
  UpdateCreatorProfileRequest,
  UpdateCreatorProfileResponse,
  SendCreatorMagicLinkRequest,
  SendCreatorMagicLinkResponse,
  SendCreatorMagicLinkSmsRequest,
  SendCreatorMagicLinkSmsResponse,
  GenerateCreatorMagicLinkRequest,
  GenerateCreatorMagicLinkResponse,
  VerifyCreatorMagicLinkRequest,
  VerifyCreatorMagicLinkResponse,
  GenerateUserMagicLinkRequest,
  GenerateUserMagicLinkResponse,
  SendUserMagicLinkRequest,
  SendUserMagicLinkResponse,
  VerifyUserMagicLinkRequest,
  VerifyUserMagicLinkResponse,
  GenerateManagerMagicLinkRequest,
  GenerateManagerMagicLinkResponse,
  SendManagerMagicLinkRequest,
  SendManagerMagicLinkResponse,
  VerifyManagerMagicLinkRequest,
  VerifyManagerMagicLinkResponse,
  ManagerLoginRequest,
  ManagerLoginResponse,
  RemoveManagerFromCreatorRequest,
  RemoveManagerFromCreatorResponse,
  SendOtpRequest,
  CheckUsernameRequest,
  CheckUsernameResponse,
  SendOtpResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  SignupRequest,
  SignupResponse,
  OAuthLoginRequest,
  OAuthLoginResponse,
  BusinessEmailLoginRequest,
  BusinessEmailLoginResponse,
  CheckEmailResponse,
  Organization,
  Account,
  GoogleSignInRequest,
  GoogleSignInResponse,
} from "../types/auth.types";
import { handleApiResponse } from "../utils/responseHandler";
import { otpRateLimiter } from "@/lib/rate-limiter";

export const authApi = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(credentials),
    });

    // Login endpoint doesn't need 401 handling since user is not authenticated yet
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Login failed");
    }

    return response.json();
  },

  getCurrentUser: async (token: string): Promise<UserProfile> => {
    const response = await fetch(`${API_BASE_URL}/user/me`, {
      method: "GET",
      headers: getAuthHeaders(token),
    });

    return handleApiResponse<UserProfile>(response);
  },

  forgotPassword: async (
    data: ForgotPasswordRequest,
  ): Promise<ForgotPasswordResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/forget-password`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send reset email");
    }

    return response.json();
  },

  verifyResetToken: async (
    data: VerifyResetTokenRequest,
  ): Promise<VerifyResetTokenResponse> => {
    const response = await fetch(
      `${API_BASE_URL}/auth/forget-password/verification`,
      {
        method: "POST",
        headers: defaultHeaders,
        body: JSON.stringify(data),
      },
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Invalid or expired token");
    }

    return response.json();
  },

  resetPassword: async (
    data: ResetPasswordRequest,
  ): Promise<ResetPasswordResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/reset-password`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to reset password");
    }

    return response.json();
  },

  // Creator Auth Methods
  creatorLogin: async (
    data: CreatorLoginRequest,
  ): Promise<CreatorLoginResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/creator/login`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send verification code");
    }

    return response.json();
  },

  creatorLoginVerify: async (
    data: CreatorLoginVerifyRequest,
  ): Promise<CreatorLoginVerifyResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/creator/login/verify`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Invalid verification code");
    }

    return response.json();
  },

  getCreatorProfile: async (token: string): Promise<CreatorProfile> => {
    const response = await fetch(`${API_BASE_URL}/auth/creator/me`, {
      method: "GET",
      headers: getAuthHeaders(token),
    });

    const data = await handleApiResponse<CreatorProfile>(response);

    return data;
  },

  // Public endpoint to get creator profile by ID (no auth required)
  getPublicCreatorProfile: async (
    creatorId: string,
  ): Promise<CreatorProfile> => {
    const response = await fetch(
      `${API_BASE_URL}/creator/${creatorId}/public`,
      {
        method: "GET",
        headers: defaultHeaders,
      },
    );

    return handleApiResponse<CreatorProfile>(response);
  },

  updateCreatorProfile: async (
    token: string,
    data: UpdateCreatorProfileRequest,
  ): Promise<UpdateCreatorProfileResponse> => {
    const response = await fetch(`${API_BASE_URL}/creator/profile`, {
      method: "PUT",
      headers: getAuthHeaders(token),
      body: JSON.stringify(data),
    });

    return handleApiResponse<UpdateCreatorProfileResponse>(response);
  },

  // Creator app Link Methods
  generateCreatorMagicLink: async (
    data: GenerateCreatorMagicLinkRequest,
  ): Promise<GenerateCreatorMagicLinkResponse> => {
    const response = await fetch(
      `${API_BASE_URL}/auth/creator/magic-link/generate`,
      {
        method: "POST",
        headers: defaultHeaders,
        body: JSON.stringify(data),
      },
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to generate app link");
    }

    return response.json();
  },

  sendCreatorMagicLink: async (
    data: SendCreatorMagicLinkRequest,
  ): Promise<SendCreatorMagicLinkResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/creator/magic-link`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send app link");
    }

    return response.json();
  },

  sendCreatorMagicLinkSms: async (
    data: SendCreatorMagicLinkSmsRequest,
  ): Promise<SendCreatorMagicLinkSmsResponse> => {
    const response = await fetch(
      `${API_BASE_URL}/auth/creator/magic-link/sms`,
      {
        method: "POST",
        headers: defaultHeaders,
        body: JSON.stringify(data),
      },
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send app link via SMS");
    }

    return response.json();
  },

  verifyCreatorMagicLink: async (
    data: VerifyCreatorMagicLinkRequest,
  ): Promise<VerifyCreatorMagicLinkResponse> => {
    const response = await fetch(
      `${API_BASE_URL}/auth/creator/magic-link/verify`,
      {
        method: "POST",
        headers: defaultHeaders,
        body: JSON.stringify(data),
      },
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Invalid or expired app link");
    }

    return response.json();
  },

  // User Magic Link Methods (for organization users)
  generateUserMagicLink: async (
    data: GenerateUserMagicLinkRequest,
  ): Promise<GenerateUserMagicLinkResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/magic-link/generate`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to generate login link");
    }

    return response.json();
  },

  sendUserMagicLink: async (
    data: SendUserMagicLinkRequest,
  ): Promise<SendUserMagicLinkResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/magic-link`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send login link");
    }

    return response.json();
  },

  verifyUserMagicLink: async (
    data: VerifyUserMagicLinkRequest,
  ): Promise<VerifyUserMagicLinkResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/magic-link/verify`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Invalid or expired login link");
    }

    return response.json();
  },

  // Manager Magic Link Methods
  generateManagerMagicLink: async (
    data: GenerateManagerMagicLinkRequest,
  ): Promise<GenerateManagerMagicLinkResponse> => {
    const response = await fetch(
      `${API_BASE_URL}/organization/${data.organization_id}/manager/${data.manager_id}/generate-magic-link`,
      {
        method: "POST",
        headers: defaultHeaders,
      },
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to generate manager magic link");
    }

    return response.json();
  },

  sendManagerMagicLink: async (
    data: SendManagerMagicLinkRequest,
  ): Promise<SendManagerMagicLinkResponse> => {
    const response = await fetch(
      `${API_BASE_URL}/organization/${data.organization_id}/manager/${data.manager_id}/send-magic-link`,
      {
        method: "POST",
        headers: defaultHeaders,
        body: JSON.stringify({ source: data.source }),
      },
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send manager magic link");
    }

    return response.json();
  },

  verifyManagerMagicLink: async (
    data: VerifyManagerMagicLinkRequest,
  ): Promise<VerifyManagerMagicLinkResponse> => {
    const response = await fetch(`${API_BASE_URL}/manager/magic-link/verify`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Invalid or expired manager magic link");
    }

    return response.json();
  },

  // Manager Login (public - no auth required)
  managerLogin: async (
    data: ManagerLoginRequest,
  ): Promise<ManagerLoginResponse> => {
    const response = await fetch(`${API_BASE_URL}/manager/magic-link/send`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send manager login link");
    }

    return response.json();
  },

  // Remove Manager from Creator
  removeManagerFromCreator: async (
    token: string,
    creatorId: string,
    data: RemoveManagerFromCreatorRequest,
  ): Promise<RemoveManagerFromCreatorResponse> => {
    const response = await fetch(
      `${API_BASE_URL}/creator/${creatorId}/remove-manager`,
      {
        method: "POST",
        headers: getAuthHeaders(token),
        body: JSON.stringify(data),
      },
    );

    return handleApiResponse<RemoveManagerFromCreatorResponse>(response);
  },

  // OTP Methods for Business User Signup/Login
  sendOtp: async (data: SendOtpRequest): Promise<SendOtpResponse> => {
    // Check rate limit by email (3 attempts per hour)
    const emailRateLimit = otpRateLimiter.check(
      `email:${data.email}`,
      3,
      60 * 60 * 1000,
      24 * 60 * 60 * 1000,
    );
    if (!emailRateLimit.allowed) {
      throw new Error(
        emailRateLimit.message ||
          "Too many verification attempts. Please try again later.",
      );
    }

    const response = await fetch(`${API_BASE_URL}/auth/otp/send`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send OTP");
    }

    return response.json();
  },

  verifyOtp: async (data: VerifyOtpRequest): Promise<VerifyOtpResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/otp/verify`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to verify OTP");
    }

    return response.json();
  },

  // Business User Signup
  signup: async (data: SignupRequest): Promise<SignupResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to sign up");
    }

    return response.json();
  },

  // OAuth Login
  oauthLogin: async (data: OAuthLoginRequest): Promise<OAuthLoginResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login/oauth`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "OAuth login failed");
    }

    return response.json();
  },

  // Google Sign-In (ID Token Flow - One Tap)
  googleSignIn: async (
    data: GoogleSignInRequest,
  ): Promise<GoogleSignInResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/google-signin`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Google sign-in failed");
    }

    return response.json();
  },

  // Creator Google Sign-In
  creatorGoogleSignIn: async (
    data: GoogleSignInRequest,
  ): Promise<GoogleSignInResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/creator/google-signin`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Google sign-in failed");
    }

    return response.json();
  },

  // Business User Email Login (OTP-based)
  businessEmailLogin: async (
    data: BusinessEmailLoginRequest,
  ): Promise<BusinessEmailLoginResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to login");
    }

    return response.json();
  },

  // Get User Organizations (requires token)
  getUserOrganizations: async (token: string): Promise<Organization[]> => {
    const response = await fetch(`${API_BASE_URL}/organization/my`, {
      method: "GET",
      headers: getAuthHeaders(token),
    });

    const data = await handleApiResponse<{ organizations: Organization[] }>(response);
    return data.organizations || [];
  },

  // Get Organization Accounts (requires token)
  getOrganizationAccounts: async (
    token: string,
    organizationId: string,
  ): Promise<Account[]> => {
    const response = await fetch(
      `${API_BASE_URL}/account/organization/${organizationId}/my`,
      {
        method: "GET",
        headers: getAuthHeaders(token),
      },
    );

    const data = await handleApiResponse<{ accounts: Account[] }>(response);
    return data.accounts || [];
  },

  // Check if email exists and determine login method
  checkEmail: async (email: string): Promise<CheckEmailResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/check-email`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Email check failed");
    }

    return response.json();
  },

  // Verify user OTP (returns token on success for existing users)
  verifyUserOtp: async (
    email: string,
    code: string,
  ): Promise<VerifyOtpResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/otp/verify`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify({ email, code }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to verify OTP");
    }

    return response.json();
  },

  // Check username availability
  checkUsername: async (
    data: CheckUsernameRequest,
  ): Promise<CheckUsernameResponse> => {
    const response = await fetch(`${API_BASE_URL}/creator/check-username`, {
      method: "POST",
      headers: defaultHeaders,
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to check username");
    }

    return response.json();
  },

  // ─── Creator phone-OTP login (Deal Finder trojan-horse signup) ──────

  creatorPhoneOtpSend: async (data: {
    phoneNumber: string;
    captchaToken?: string;
  }): Promise<{ success: boolean; message: string; expiresIn: string }> => {
    const response = await fetch(
      `${API_BASE_URL}/auth/creator/phone-otp/send`,
      {
        method: "POST",
        headers: defaultHeaders,
        body: JSON.stringify(data),
      },
    );
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to send verification code");
    }
    return response.json();
  },

  creatorPhoneOtpVerify: async (data: {
    phoneNumber: string;
    code: string;
    igUsername?: string;
    igDisplayName?: string;
    igAvatarUrl?: string;
    igBio?: string;
    email?: string;
  }): Promise<{ token: string; isNewCreator: boolean }> => {
    const response = await fetch(
      `${API_BASE_URL}/auth/creator/phone-otp/verify`,
      {
        method: "POST",
        headers: defaultHeaders,
        body: JSON.stringify(data),
      },
    );
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Invalid verification code");
    }
    return response.json();
  },
};
