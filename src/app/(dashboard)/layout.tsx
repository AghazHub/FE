"use client";

import React, { useEffect } from "react";
import { AppShell } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import Sidebar from "@/components/App/Sidebar";
import AppHeader from "@/components/App/AppHeader";
import AuthGuard from "@/lib/auth/AuthGuard";
import { useAuthStore } from "@/stores/authStore";
import { useSidebarStore } from "@/stores/sidebarStore";

const PRIMARY_NAV_WIDTH = 72;
const HEADER_HEIGHT = 56;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const { isCollapsed, setIsCollapsed } = useSidebarStore();
  const token = useAuthStore((state) => state.token);
  const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser);

  useEffect(() => {
    if (token) {
      fetchCurrentUser().catch(() => {});
    }
  }, [token, fetchCurrentUser]);

  return (
    <AuthGuard>
      <AppShell
        padding="md"
        header={{ height: HEADER_HEIGHT }}
        navbar={{
          width: PRIMARY_NAV_WIDTH,
          breakpoint: "sm",
          collapsed: { mobile: !isCollapsed },
        }}
      >
        <AppShell.Header>
          <AppHeader
            isMobile={isMobile}
            onMobileMenuToggle={() => setIsCollapsed(!isCollapsed)}
          />
        </AppShell.Header>

        <AppShell.Navbar p={0}>
          <Sidebar
            isMobile={isMobile}
            isCollapsed={isCollapsed}
            onClose={() => setIsCollapsed(false)}
          />
        </AppShell.Navbar>

        <AppShell.Main>{children}</AppShell.Main>
      </AppShell>
    </AuthGuard>
  );
}
