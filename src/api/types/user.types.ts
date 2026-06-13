// api/types/user.types.ts

export interface CampaignUser {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  joined_at: string;
  created_at: string;
  updated_at: string;
}

export interface CampaignUsersResponse {
  users: CampaignUser[];
  total: number;
}

export interface AccountUser {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  email: string;
  account_role: "ADMIN" | "MANAGER" | "CLIENT";
  first_joined_at: string;
  created_at: string;
  updated_at: string;
  campaigns?: Array<{
    campaign_id: string;
    campaign_name: string;
    campaign_code: string;
    role: "ADMIN" | "MANAGER" | "CLIENT";
  }>;
}

export interface AccountUsersResponse {
  users: AccountUser[];
  total: number;
}

export interface InvitationValidationResponse {
  valid: boolean;
  email?: string;
  organizationName?: string;
  invitationType?: string;
}

export interface AcceptInvitationRequest {
  token: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  password?: string;
}

export interface AcceptInvitationResponse {
  success: boolean;
  message?: string;
  token?: string;
}

export interface UpdateCmsCreatorIdRequest {
  cmsCreatorId: string;
}

export interface UpdateCmsCreatorIdResponse {
  message: string;
  oldCmsCreatorId: string;
  newCmsCreatorId: string;
  usersUpdated: number;
}

export interface TempCmsIdResponse {
  tempCmsCreatorId: string;
  isTemporary: boolean;
  createdAt: string;
}

export interface SendCreatorInvitationRequest {
  email: string;
}

export interface SendCreatorInvitationResponse {
  message: string;
  email: string;
  sentAt: string;
}

export interface SendManagerInvitationRequest {
  email: string;
  creatorName: string;
}

export interface SendManagerInvitationResponse {
  message: string;
  email: string;
  creatorName: string;
  invitationLink: string;
  sentAt: string;
  expiresAt: string;
}

export type OrganizationRole = "ADMIN" | "USER";
export type AccountCampaignRole = "ADMIN" | "MANAGER" | "CLIENT";

export interface UpdateUserRoleRequest {
  level: "organization" | "account" | "campaign";
  entity_id: string;
  user_id: string;
  role: OrganizationRole | AccountCampaignRole;
}

export interface UpdateUserRoleResponse {
  success: boolean;
  message: string;
}
