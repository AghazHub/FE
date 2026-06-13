// Connection Types
export type Provider = "facebook" | "instagram" | "twitter" | "linkedin";

export interface Connection {
  id: string;
  name: string;
  provider: Provider;
  providerAccountId?: string;
  isHealthy: boolean;
  lastSyncedAt?: string;
  accountId?: string;
  followersCount?: number;
  error?: string;
  createdAt?: string;
}

// Business Social Account (different from creator social account)
export interface BusinessSocialAccount {
  id: string;
  provider: string;
  providerAccountId?: string | null;
  name?: string | null;
  isHealthy: boolean;
  createdAt?: string | null;
  updatedAt?: string | null;
}
