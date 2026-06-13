"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initMixpanel, MixpanelClient } from "@/lib/mixpanel";
import { useAuthStore } from "@/stores/authStore";

/**
 * MixpanelProvider
 *
 * Drop this around your app in layout.tsx. It handles:
 *   1. SDK initialisation (once, client-side only)
 *   2. User identification whenever auth state changes
 *   3. Automatic page-view tracking on every route change
 *   4. Profile reset on logout
 */
export function MixpanelProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  // 1. Initialise SDK once
  useEffect(() => {
    initMixpanel();
    MixpanelClient.registerSuperProperties({
      app_version: process.env.NEXT_PUBLIC_APP_VERSION ?? "dev",
      environment: process.env.NEXT_PUBLIC_APP_ENV ?? "development",
    });
  }, []);

  // 2. Identify user when auth state resolves
  useEffect(() => {
    if (!isAuthenticated || !user) {
      MixpanelClient.reset();
      return;
    }

    MixpanelClient.identify(user.id);
    MixpanelClient.setPeople({
      $email: user.email,
      $name: `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim(),
      $created: user.created_at,
      status: user.status,
    });
  }, [isAuthenticated, user]);

  // 3. Page view on every route change
  useEffect(() => {
    MixpanelClient.trackPageView(pathname);
  }, [pathname]);

  return <>{children}</>;
}
