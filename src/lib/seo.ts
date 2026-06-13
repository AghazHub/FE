/**
 * SEO helper utilities — App Router equivalent of theodorusclarence's
 * helper.client.ts `openGraph()` function.
 *
 * Usage example:
 *   import { getOgImageUrl, buildMetadata } from '@/lib/seo';
 */

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const defaultMeta = {
  siteName: "App",
  description: "A Next.js application.",
  url: BASE_URL,
  type: "website" as const,
  robots: "follow, index",
  twitterHandle: "@app",
};

/** Build the URL to our /api/og dynamic image generator */
export function getOgImageUrl({
  title,
  description,
  logo,
}: {
  title: string;
  description?: string;
  logo?: string;
}): string {
  const params = new URLSearchParams({ siteName: title });
  if (description) params.set("description", description);
  if (logo) params.set("logo", logo);
  return `/api/og?${params.toString()}`;
}

/** Shorthand: build just the images array for openGraph / twitter */
export function getOgImages(title: string, description?: string) {
  return [
    {
      url: getOgImageUrl({ title, description }),
      width: 1200,
      height: 630,
      alt: title,
    },
  ];
}
