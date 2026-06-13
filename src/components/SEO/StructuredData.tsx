"use client";

import { usePathname } from "next/navigation";
import { defaultMeta } from "@/lib/seo";

type JsonLdValue = Record<string, unknown>;

const baseUrl = defaultMeta.url.replace(/\/+$/, "");

const routeLabelMap: Record<string, string> = {
  "": "Home",
  "all-creators": "All Creators",
  business: "Business",
  creator: "Creator",
  "creator/onboarding": "Creator Signup",
  "find-deals": "Find Brand Deals",
  "forgot-password": "Forgot Password",
  "get-started": "Get Started",
  login: "Log In",
  privacy: "Privacy Policy",
  terms: "Terms of Use",
};

const titleizeSegment = (segment: string): string =>
  segment
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");

const getLabelForPath = (segments: string[], index: number): string => {
  const pathKey = segments.slice(0, index + 1).join("/");
  if (routeLabelMap[pathKey]) {
    return routeLabelMap[pathKey];
  }

  const segment = segments[index];

  if (segments[0] === "creator" && segments.length === 2) {
    if (segments[1] === "onboarding") {
      return "Creator Signup";
    }

    if (segments[1] === "social-accounts") {
      return "Social Accounts";
    }

    if (segments[1] === "my-deals") {
      return "My Deals";
    }

    if (segments[1] === "inbox") {
      return "Inbox";
    }

    if (segments[1] === "deliverables") {
      return "Deliverables";
    }

    return "Creator Profile";
  }

  if (segments[0] === "for" && segments.length === 2) {
    return "Creators for Brand";
  }

  return titleizeSegment(segment);
};

const buildBreadcrumbSchema = (pathname: string): JsonLdValue => {
  const segments = pathname.split("/").filter(Boolean);

  const itemListElement = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: baseUrl,
    },
    ...segments.map((_, index) => {
      const path = `/${segments.slice(0, index + 1).join("/")}`;
      return {
        "@type": "ListItem",
        position: index + 2,
        name: getLabelForPath(segments, index),
        item: `${baseUrl}${path}`,
      };
    }),
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement,
  };
};

const buildOrganizationSchema = (): JsonLdValue => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: defaultMeta.siteName,
  url: baseUrl,
  logo: `${baseUrl}/icons/app-logo.svg`,
});

const buildWebSiteSchema = (): JsonLdValue => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: defaultMeta.siteName,
  url: baseUrl,
  description: defaultMeta.description,
});

const buildSchemas = (pathname: string): JsonLdValue[] => {
  const schemas: JsonLdValue[] = [];

  if (pathname === "/") {
    schemas.push(buildOrganizationSchema(), buildWebSiteSchema());
  }

  schemas.push(buildBreadcrumbSchema(pathname));

  return schemas;
};

export default function StructuredData() {
  const pathname = usePathname() || "/";
  const schemas = buildSchemas(pathname);

  return (
    <>
      {schemas.map((schema) => (
        <script
          key={`${schema["@type"]}-${pathname}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
