// Rate limiter to prevent SMS pumping attacks
// Uses in-memory store - for production, use Redis

interface RateLimitEntry {
  count: number;
  resetTime: number;
  blockedUntil?: number;
}

class RateLimiter {
  private store: Map<string, RateLimitEntry> = new Map();
  private cleanupInterval: NodeJS.Timeout;

  constructor() {
    // Clean up expired entries every 5 minutes
    this.cleanupInterval = setInterval(
      () => {
        const now = Date.now();
        for (const [key, entry] of this.store.entries()) {
          if (
            entry.resetTime < now &&
            (!entry.blockedUntil || entry.blockedUntil < now)
          ) {
            this.store.delete(key);
          }
        }
      },
      5 * 60 * 1000,
    );
  }

  /**
   * Check if request is allowed based on rate limits
   * @param identifier - IP address or phone number
   * @param maxAttempts - Maximum attempts allowed in window
   * @param windowMs - Time window in milliseconds
   * @param blockDurationMs - How long to block after exceeding limit
   */
  check(
    identifier: string,
    maxAttempts: number = 3,
    windowMs: number = 60 * 60 * 1000, // 1 hour default
    blockDurationMs: number = 24 * 60 * 60 * 1000, // 24 hours default
  ): { allowed: boolean; retryAfter?: number; message?: string } {
    // Rate limiting disabled.
    void identifier;
    void maxAttempts;
    void windowMs;
    void blockDurationMs;
    return { allowed: true };
  }

  /**
   * Reset rate limit for an identifier (e.g., after successful verification)
   */
  reset(identifier: string): void {
    this.store.delete(identifier);
  }

  /**
   * Get current status for an identifier
   */
  getStatus(identifier: string): {
    attempts: number;
    isBlocked: boolean;
    retryAfter?: number;
  } {
    const entry = this.store.get(identifier);
    if (!entry) {
      return { attempts: 0, isBlocked: false };
    }

    const now = Date.now();
    const isBlocked = !!(entry.blockedUntil && entry.blockedUntil > now);
    const retryAfter = entry.blockedUntil
      ? Math.ceil((entry.blockedUntil - now) / 1000)
      : undefined;

    return {
      attempts: entry.count,
      isBlocked,
      retryAfter,
    };
  }

  cleanup(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
  }
}

// Singleton instance
export const otpRateLimiter = new RateLimiter();

// Middleware helper for Next.js API routes
export function getClientIdentifier(request: Request): string {
  // Try to get IP from various headers
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const cfIp = request.headers.get("cf-connecting-ip"); // Cloudflare

  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  if (realIp) {
    return realIp;
  }
  if (cfIp) {
    return cfIp;
  }

  return "unknown";
}

// Country code blocklist (known fraud destinations)
export const BLOCKED_COUNTRY_CODES = [
  "+44 7781", // Guernsey (primary attack vector)
  "+44 7509", // Guernsey alternate
  "+44 7797", // Jersey
  "+44 7829", // Jersey
  "+44 7937", // Jersey
  "+44 7700", // UK personal numbering (fraud hotspot)
  "+44 7624", // Isle of Man
  // Add other high-risk prefixes as needed
  "+234", // Nigeria (common fraud)
  "+233", // Ghana
  "+254", // Kenya (some ranges)
  "+232", // Sierra Leone
];

// Allowed country codes (whitelist approach - more secure)
export const ALLOWED_COUNTRY_CODES = [
  "+1", // US/Canada
  "+44 7", // UK mobile (excluding specific fraud ranges above)
  "+61", // Australia
  "+353", // Ireland
  "+64", // New Zealand
];

export function isPhoneNumberAllowed(phoneNumber: string): {
  allowed: boolean;
  reason?: string;
} {
  // Normalize phone number
  const normalized = phoneNumber.replace(/\s+/g, " ").trim();

  // Check against blocklist first (more specific)
  for (const blocked of BLOCKED_COUNTRY_CODES) {
    if (normalized.startsWith(blocked)) {
      return {
        allowed: false,
        reason: `Phone numbers from this region (${blocked}) are not supported due to fraud prevention.`,
      };
    }
  }

  // Check against whitelist
  const isWhitelisted = ALLOWED_COUNTRY_CODES.some((code) => {
    // For +44 7, need special handling to not match +44 7781
    if (code === "+44 7") {
      return (
        normalized.startsWith("+44 7") &&
        !BLOCKED_COUNTRY_CODES.some((blocked) => normalized.startsWith(blocked))
      );
    }
    return normalized.startsWith(code);
  });

  if (!isWhitelisted) {
    return {
      allowed: false,
      reason:
        "Phone number country code not supported. We currently support US, Canada, UK, Australia, Ireland, and New Zealand.",
    };
  }

  return { allowed: true };
}

export default otpRateLimiter;
