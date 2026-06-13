/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  allowedDevOrigins: ["superdeal-frontend.localhost:1355"],

  async redirects() {
    return [
      {
        source: "/blog",
        has: [{ type: "query", key: "category", value: "(?<category>.+)" }],
        destination: "/blog/category/:category",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors https://admin.shopify.com https://*.myshopify.com;",
          },
        ],
      },
    ];
  },

  experimental: {
    optimizePackageImports: ["@mantine/core", "@mantine/hooks", "lucide-react"],
  },

  env: {
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    NEXT_PUBLIC_API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL,
    NEXT_PUBLIC_BUSINESS_API_BASE_URL: process.env.NEXT_PUBLIC_BUSINESS_API_BASE_URL,
    NEXT_PUBLIC_MENTIONS_API_KEY: process.env.NEXT_PUBLIC_MENTIONS_API_KEY,
    NEXT_PUBLIC_SCRAPPER_BASE_URL: process.env.NEXT_PUBLIC_SCRAPPER_BASE_URL,
    NEXT_PUBLIC_AUTH_SERVICE_BASE_URL: process.env.NEXT_PUBLIC_AUTH_SERVICE_BASE_URL,
    NEXT_PUBLIC_SHOPIFY_API_KEY: process.env.NEXT_PUBLIC_SHOPIFY_API_KEY,
    NEXT_PUBLIC_GOOGLE_CLIENT_ID: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
  },

  images: {
    formats: ["image/webp", "image/avif"],
    minimumCacheTTL: 60,
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
        pathname: "/**",
      },
    ],
  },

  compress: true,

  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ["@svgr/webpack"],
    });
    return config;
  },

  output: "standalone",
};

export default nextConfig;
