"use client";

import { Box, Group, Stack, Text, Button } from "@mantine/core";
import { useThemeStore } from "@/stores/themeStore";

interface FundingBannerProps {
  title: string;
  body: string;
  primaryCta: string;
  secondaryCta: string;
  onPrimaryClick: () => void;
  onSecondaryClick: () => void;
  loading?: boolean;
}

const FundingBanner: React.FC<FundingBannerProps> = ({
  title,
  body,
  primaryCta,
  secondaryCta,
  onPrimaryClick,
  onSecondaryClick,
  loading = false,
}) => {
  const { theme } = useThemeStore();

  return (
    <Box
      p="lg"
      style={{
        backgroundColor: theme === "dark" ? "#1e3a5f" : "#FFFFFF",
        borderRadius: "12px",
        border: `1px solid ${theme === "dark" ? "#2563eb" : "#E5E7EB"}`,
      }}
    >
      <Stack gap="xs">
        <Text
          size="md"
          fw={600}
          style={{
            color: theme === "dark" ? "#fff" : "#111827",
          }}
        >
          {title}
        </Text>
        <Text
          size="sm"
          style={{
            color: theme === "dark" ? "#cbd5e1" : "#6B7280",
          }}
        >
          {body}
        </Text>
      </Stack>
      <Group gap="md" mt="md">
        <Button
          size="sm"
          radius="md"
          onClick={onPrimaryClick}
          loading={loading}
          disabled={loading}
          style={{
            backgroundColor: theme === "dark" ? "#1e293b" : "#111827",
            color: "#ffffff",
          }}
        >
          {primaryCta}
        </Button>
        <Button
          size="sm"
          radius="md"
          variant="subtle"
          color="gray"
          onClick={onSecondaryClick}
          disabled={loading}
        >
          {secondaryCta}
        </Button>
      </Group>
    </Box>
  );
};

export default FundingBanner;
