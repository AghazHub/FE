"use client";

import React from "react";
import { Box, Group, Stack, Text } from "@mantine/core";
import { useThemeStore } from "@/stores/themeStore";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /**
   * Right-aligned content — search bars, action buttons, filters, etc.
   * On narrow viewports (< 640px) this stacks below the title instead of
   * crowding it.
   */
  actions?: React.ReactNode;
}

/**
 * Canonical page title block. Used on every top-level page across creator,
 * business, and manager surfaces so typography, spacing, and responsive
 * behavior stay consistent.
 *
 * Part of J-Plot (SUPER-196).
 */
export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  const { theme } = useThemeStore();

  return (
    <Box mb="lg">
      <Group
        justify="space-between"
        align="flex-start"
        wrap="wrap"
        gap="md"
      >
        <Stack gap={4} style={{ flex: 1, minWidth: 0 }}>
          <Text
            size="22px"
            fw={600}
            style={{
              color: theme === "dark" ? "#ffffff" : "#18181b",
              lineHeight: 1.2,
            }}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text size="sm" c="dimmed">
              {subtitle}
            </Text>
          ) : null}
        </Stack>
        {actions ? (
          <Box style={{ flexShrink: 0 }}>{actions}</Box>
        ) : null}
      </Group>
    </Box>
  );
}
