"use client";

import React from "react";
import { Button, Group, Stack, Text } from "@mantine/core";
import type { LucideIcon } from "lucide-react";

interface ContextualEmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: LucideIcon;
}

export const ContextualEmptyState: React.FC<ContextualEmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon: Icon,
}) => {
  return (
    <Stack gap="xs" py="md">
      <Group gap="xs" wrap="nowrap">
        {Icon ? <Icon size={18} style={{ color: "var(--muted-text)" }} /> : null}
        <Text fw={600}>{title}</Text>
      </Group>
      <Text size="sm" c="dimmed">
        {description}
      </Text>
      {actionLabel && onAction ? (
        <Group mt="xs">
          <Button size="xs" onClick={onAction} className="btn-primary">
            {actionLabel}
          </Button>
        </Group>
      ) : null}
    </Stack>
  );
};
