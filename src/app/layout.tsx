import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@mantine/core/styles.css";
import { ColorSchemeScript } from "@mantine/core";
import { Toaster } from "sonner";
import { ThemeProvider } from "../lib/theme/ThemeProvider";
import { MixpanelProvider } from "../components/MixpanelProvider";
import { defaultMeta } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(defaultMeta.url),
  title: {
    default: defaultMeta.siteName,
    template: `%s | ${defaultMeta.siteName}`,
  },
  description: defaultMeta.description,
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <ColorSchemeScript />
      </head>
      <body suppressHydrationWarning>
        <MixpanelProvider>
          <ThemeProvider>
            {children}
            <Toaster
              position="top-right"
              richColors
              closeButton
              duration={5000}
            />
          </ThemeProvider>
        </MixpanelProvider>
      </body>
    </html>
  );
}
