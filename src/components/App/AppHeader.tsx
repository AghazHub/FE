"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Burger, Group, Menu, Text, UnstyledButton } from "@mantine/core";
import { LogOut } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";

interface AppHeaderProps {
  isMobile?: boolean;
  onMobileMenuToggle?: () => void;
}

export default function AppHeader({
  isMobile,
  onMobileMenuToggle,
}: AppHeaderProps) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const displayName = user
    ? `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim() || user.email
    : "Account";

  return (
    <Group h="100%" px="md" justify="space-between">
      <Group gap="sm">
        {isMobile && <Burger opened={false} onClick={onMobileMenuToggle} size="sm" />}
        <Text fw={600}>Dashboard</Text>
      </Group>

      <Menu shadow="md" width={200} position="bottom-end">
        <Menu.Target>
          <UnstyledButton>
            <Text size="sm">{displayName}</Text>
          </UnstyledButton>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item
            leftSection={<LogOut size={16} />}
            onClick={handleLogout}
          >
            Log out
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </Group>
  );
}
