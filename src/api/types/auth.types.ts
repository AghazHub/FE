// api/types/auth.types.ts

// Notification Preference Enum
export enum NotificationPreference {
  EMAIL = "EMAIL",
  SMS = "SMS",
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

export interface UserProfile {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string | null;
  type: string;
  APP_ROLE: "ADMIN" | "USER";
  status: string;
  profile_picture_id: string | null;
  refresh_token: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  profile_picture: string | null;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  data: boolean;
}

export interface VerifyResetTokenRequest {
  token: string;
}

export interface VerifyResetTokenResponse {
  token: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface ResetPasswordResponse {
  data: boolean;
}

// Creator Auth Types
export interface CreatorLoginRequest {
  email: string;
}

export interface CreatorLoginResponse {
  success: boolean;
  message: string;
  expiresIn: string;
}

export interface CreatorLoginVerifyRequest {
  email: string;
  otp_code: string;
}

export interface CreatorLoginVerifyResponse {
  token: string;
}

export interface CreatorShippingAddress {
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
}

export interface CreatorManagerAddress {
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
  country?: string;
}

export interface CreatorManager {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address?: CreatorManagerAddress | null;
}

export interface CreatorProfile {
  id: string;
  first_name: string;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  username: string | null;
  bio: string | null;
  tags: string[];
  profile_picture_id: number | null;
  banner_id: number | null;
  profile_picture_url: string | null;
  banner_url: string | null;
  provider_id: string | null;
  provider_type: string | null;
  shipping_address: CreatorShippingAddress | null;
  instagram: string | null;
  instagram_followers: number | null;
  tiktok: string | null;
  tiktok_followers: number | null;
  youtube: string | null;
  youtube_audience: number | null;
  manager?: CreatorManager | null;
  notification_preference?: string | null;
  brand_collaborations?: Array<{
    accountName: string;
    collaborationDate: string | null;
    accountLogoUrl: string | null;
  }> | null;
  created_at: string;
  updated_at: string;
}

export interface UpdateCreatorProfileRequest {
  first_name?: string;
  last_name?: string;
  username?: string;
  bio?: string;
  tags?: string[];
  profile_picture_id?: number;
  banner_id?: number;
  shipping_address?: Record<string, any>;
  phone?: string;
  notification_preference?: NotificationPreference;
}

export interface UpdateCreatorProfileResponse {
  message: string;
  creator: {
    id: string;
    first_name: string;
    last_name: string | null;
    email: string | null;
    phone: string | null;
    shipping_address: Record<string, any> | null;
    bio: string | null;
    tags: string[];
    profile_picture_id: number | null;
    banner_id: number | null;
    created_at: Date | string;
    updated_at: Date | string;
  };
}

// Creator app Link Types
export interface SendCreatorMagicLinkRequest {
  creator_id: string;
}

export interface SendCreatorMagicLinkResponse {
  success: boolean;
  message: string;
  expiresIn: string;
}

export interface SendCreatorMagicLinkSmsRequest {
  creator_id: string;
  organization_id: string;
}

export interface SendCreatorMagicLinkSmsResponse {
  success: boolean;
  message: string;
  expiresIn: string;
}

export interface GenerateCreatorMagicLinkRequest {
  creator_id: string;
}

export interface GenerateCreatorMagicLinkResponse {
  magic_link: string;
  token: string;
  expires_in: string;
  expires_at: string;
}

export interface VerifyCreatorMagicLinkRequest {
  token: string;
  invited_deal_id?: string;
  claimed_by: string;
  invitation_token?: string;
}

export interface VerifyCreatorMagicLinkResponse {
  token: string;
}

// User Magic Link Types (for organization users login)
export interface GenerateUserMagicLinkRequest {
  email: string;
}

export interface GenerateUserMagicLinkResponse {
  magic_link: string;
  token: string;
  expires_in: string;
  expires_at: string;
}

export interface SendUserMagicLinkRequest {
  email: string;
}

export interface SendUserMagicLinkResponse {
  success: boolean;
  message: string;
  expiresIn: string;
}

export interface VerifyUserMagicLinkRequest {
  token: string;
}

export interface VerifyUserMagicLinkResponse {
  token: string;
}

// Manager Magic Link Types
export interface GenerateManagerMagicLinkRequest {
  organization_id: string;
  manager_id: string;
}

export interface GenerateManagerMagicLinkResponse {
  magic_link_url: string;
  token: string;
  expires_at: string;
}

export interface SendManagerMagicLinkRequest {
  organization_id: string;
  manager_id: string;
  source: "email" | "sms";
}

export interface SendManagerMagicLinkResponse {
  message: string;
  magic_link_url: string;
}

export interface VerifyManagerMagicLinkRequest {
  token: string;
  claimed_by: string;
  invited_deal_id: string;
}

export interface VerifyManagerMagicLinkResponse {
  token: string;
}

// Manager Login (public - no auth required)
export interface ManagerLoginRequest {
  email: string;
}

export interface ManagerLoginResponse {
  success: boolean;
  message: string;
  expiresIn: string;
}

export interface RemoveManagerFromCreatorRequest {
  manager_id: string;
}

export interface RemoveManagerFromCreatorResponse {
  message: string;
  creator_id: string;
  manager_id: string;
}

// OTP Types for Business User Signup/Login
export interface SendOtpRequest {
  email: string;
  company_name?: string;
}

export interface SendOtpResponse {
  success: boolean;
  message: string;
}

export interface VerifyOtpRequest {
  email: string;
  code: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  verified: boolean;
  message: string;
  token?: string;
  /** When present, use same flow as Google login (engagement + contract) */
  account_id?: string;
  organization_id?: string;
}

// Business User Signup Types
export interface SignupRequest {
  email: string;
  first_name: string;
  last_name?: string;
  company_name?: string;
  /** When completing signup after OTP (no session token yet). */
  password?: string;
  providerId?: string;
  providerType?: "GOOGLE";
}

export interface SignupResponse {
  token: string;
  account_id: string;
  organization_id: string;
}

// OAuth Login Types
export interface OAuthLoginRequest {
  token: string;
  type: "GOOGLE";
}

export interface OAuthLoginResponse {
  token: string;
}

// Business User Email Login Types (OTP-based)
export interface BusinessEmailLoginRequest {
  email: string;
  password?: string; // Optional for OTP-only flow
}

export interface BusinessEmailLoginResponse {
  success?: boolean;
  message: string;
  /** When API returns these, use same flow as Google login (engagement + contract) */
  token?: string;
  account_id?: string;
  organization_id?: string;
}

// Check Email Response
export interface CheckEmailResponse {
  success: boolean;
  message: string;
  isPassword: boolean; // true = show password field, false = show OTP flow
}

// Organization and Account Selection Types
export interface Organization {
  id: string;
  name: string;
  created_at?: string;
  updated_at?: string;
}

export interface Account {
  id: string;
  name: string;
  organization_id: string;
  created_at?: string;
  updated_at?: string;
}

// Google Sign-In Types (Authorization Code Flow - Redirect)
export interface GoogleSignInRequest {
  google_code: string;
  redirect_uri: string;
  company_name?: string;
}

export interface GoogleSignInResponse {
  token: string;
  account_id: string;
  organization_id: string;
}

// Username Check Types
export interface CheckUsernameRequest {
  username: string;
}

export interface CheckUsernameResponse {
  available: boolean;
  username: string;
  message: string;
}
