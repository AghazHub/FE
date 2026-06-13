import { defaultMeta } from "@/lib/seo";

const getBaseUrl = (): string => {
  const envUrl = process.env.NEXT_PUBLIC_APP_URL;
  const baseUrl = envUrl || defaultMeta.url;
  return baseUrl.replace(/\/+$/, "");
};

export function GET() {
  const baseUrl = getBaseUrl();

  const body = [
    "User-agent: *",
    "Allow: /",
    "Disallow: /login",
    "Disallow: /forgot-password",
    "Disallow: /creator/onboarding",
    "Disallow: /_next/",
    `Sitemap: ${baseUrl}/sitemap.xml`,
  ].join("\n");

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
