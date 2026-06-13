"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Stack, Tooltip, UnstyledButton } from "@mantine/core";
import { LayoutDashboard, Settings } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  isMobile?: boolean;
  isCollapsed?: boolean;
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <Stack gap="xs" p="sm" align="center">
      {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Tooltip key={href} label={label} position="right">
            <UnstyledButton
              component={Link}
              href={href}
              onClick={onClose}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 44,
                height: 44,
                borderRadius: 10,
                color: active ? "var(--mantine-color-blue-6)" : "#71717a",
                backgroundColor: active
                  ? "var(--mantine-color-blue-0)"
                  : "transparent",
              }}
              aria-label={label}
            >
              <Icon size={20} />
            </UnstyledButton>
          </Tooltip>
        );
      })}
    </Stack>
  );
}
