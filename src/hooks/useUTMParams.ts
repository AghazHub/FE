"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";

const STORAGE_KEY = "app_utm";
const TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

export type UTMParams = Partial<Record<(typeof UTM_KEYS)[number], string>>;

interface StoredUTM {
  params: UTMParams;
  timestamp: number;
}

function readFromStorage(): UTMParams {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const stored: StoredUTM = JSON.parse(raw);
    if (Date.now() - stored.timestamp > TTL_MS) {
      localStorage.removeItem(STORAGE_KEY);
      return {};
    }
    return stored.params;
  } catch {
    return {};
  }
}

function writeToStorage(params: UTMParams): void {
  if (typeof window === "undefined") return;
  try {
    const stored: StoredUTM = { params, timestamp: Date.now() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // localStorage may be unavailable (e.g. private browsing)
  }
}

/**
 * Clear stored UTM params. Call after signup completion.
 */
export function clearUTMParams(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * useUTMParams
 *
 * Captures UTM query params from the URL on mount and persists them
 * in localStorage. Returns the stored params for attaching to analytics
 * events. Params expire after 30 days.
 */
export function useUTMParams(): UTMParams {
  const searchParams = useSearchParams();

  useEffect(() => {
    const fromUrl: UTMParams = {};
    let hasAny = false;

    for (const key of UTM_KEYS) {
      const value = searchParams.get(key);
      if (value) {
        fromUrl[key] = value;
        hasAny = true;
      }
    }

    if (hasAny) {
      // Merge with existing — new URL params overwrite stale ones
      const existing = readFromStorage();
      writeToStorage({ ...existing, ...fromUrl });
    }
  }, [searchParams]);

  // Always return the latest stored params (or fresh URL params)
  return useMemo(() => readFromStorage(), [searchParams]);
}
