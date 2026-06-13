"use client";

import { Card, Stack, Text, Title } from "@mantine/core";
import { useAuthStore } from "@/stores/authStore";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <Stack gap="md">
      <div>
        <Title order={2}>Dashboard</Title>
        <Text c="dimmed" size="sm">
          Welcome{user?.first_name ? `, ${user.first_name}` : ""}.
        </Text>
      </div>

      <Card withBorder radius="md" padding="lg">
        <Text>
          This is your starting point. Build your app&apos;s features here.
        </Text>
      </Card>
    </Stack>
  );
}
