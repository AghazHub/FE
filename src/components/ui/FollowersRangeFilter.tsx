"use client";
import React, { useState } from "react";
import {
  Menu,
  Button,
  Group,
  ActionIcon,
  Text,
  Stack,
  Divider,
  NumberInput,
} from "@mantine/core";
import { Users, X } from "lucide-react";

interface FollowersRange {
  min: number | null;
  max: number | null;
}

interface FollowersRangeFilterProps {
  value: FollowersRange;
  onChange: (value: FollowersRange) => void;
  placeholder?: string;
  size?: "xs" | "sm" | "md" | "lg";
  showClearButton?: boolean;
}

const FollowersRangeFilter: React.FC<FollowersRangeFilterProps> = ({
  value,
  onChange,
  placeholder = "All Followers",
  size = "xs",
  showClearButton = true,
}) => {
  const [opened, setOpened] = useState(false);
  // Temporary state to hold values until Done is clicked
  const [tempMin, setTempMin] = useState<number | null>(value.min);
  const [tempMax, setTempMax] = useState<number | null>(value.max);

  // Update temp state when dropdown opens
  React.useEffect(() => {
    if (opened) {
      setTempMin(value.min);
      setTempMax(value.max);
    }
  }, [opened, value.min, value.max]);

  const handleClear = () => {
    setTempMin(null);
    setTempMax(null);
    onChange({ min: null, max: null });
    setOpened(false);
  };

  const handleMinChange = (val: string | number) => {
    const numVal = typeof val === "string" ? parseFloat(val) : val;
    setTempMin(isNaN(numVal) ? null : numVal);
  };

  const handleMaxChange = (val: string | number) => {
    const numVal = typeof val === "string" ? parseFloat(val) : val;
    setTempMax(isNaN(numVal) ? null : numVal);
  };

  const handleQuickFilter = (min: number | null, max: number | null) => {
    setTempMin(min);
    setTempMax(max);
  };

  const handleDone = () => {
    onChange({ min: tempMin, max: tempMax });
    setOpened(false);
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    }
    return num.toString();
  };

  const getButtonText = () => {
    if (value.min === null && value.max === null) {
      return placeholder;
    }

    if (value.min !== null && value.max !== null) {
      return `${formatNumber(value.min)} - ${formatNumber(value.max)}`;
    }

    if (value.min !== null) {
      return `${formatNumber(value.min)}+`;
    }

    if (value.max !== null) {
      return `< ${formatNumber(value.max)}`;
    }

    return placeholder;
  };

  const isFiltered = value.min !== null || value.max !== null;

  return (
    <Group gap={4} align="center">
      <Menu
        opened={opened}
        onChange={setOpened}
        shadow="md"
        width={280}
        position="bottom-start"
      >
        <Menu.Target>
          <Button
            variant={isFiltered ? "filled" : "subtle"}
            color={isFiltered ? "blue" : "gray"}
            size={size}
            rightSection={<Users size={12} />}
            style={{
              fontSize: "11px",
              height: "24px",
              paddingLeft: "8px",
              paddingRight: "8px",
              maxWidth: "120px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {getButtonText()}
          </Button>
        </Menu.Target>

        <Menu.Dropdown
          style={{
            backgroundColor: "var(--card-background)",
            borderColor: "var(--border-color)",
          }}
        >
          <Stack gap="md" p="md">
            <Group justify="space-between">
              <Text size="sm" fw={600}>
                Filter by Followers
              </Text>
              <Button
                variant="subtle"
                size="xs"
                onClick={handleClear}
                style={{ fontSize: "10px", height: "20px" }}
              >
                Clear
              </Button>
            </Group>

            <Divider />

            <Stack gap="sm">
              <div>
                <Text size="xs" mb={4}>
                  Minimum Followers
                </Text>
                <NumberInput
                  value={tempMin ?? ""}
                  onChange={handleMinChange}
                  placeholder="e.g., 1000"
                  size="xs"
                  min={0}
                  max={tempMax || undefined}
                />
              </div>

              <div>
                <Text size="xs" mb={4}>
                  Maximum Followers
                </Text>
                <NumberInput
                  value={tempMax ?? ""}
                  onChange={handleMaxChange}
                  placeholder="e.g., 100000"
                  size="xs"
                  min={tempMin || 0}
                />
              </div>
            </Stack>

            <Divider />

            <Group gap="xs">
              <Text size="xs" c="dimmed">
                Quick filters:
              </Text>
            </Group>
            <Group gap="xs">
              <Button
                size="xs"
                variant="subtle"
                onClick={() => handleQuickFilter(1000, 10000)}
              >
                1K-10K
              </Button>
              <Button
                size="xs"
                variant="subtle"
                onClick={() => handleQuickFilter(10000, 100000)}
              >
                10K-100K
              </Button>
              <Button
                size="xs"
                variant="subtle"
                onClick={() => handleQuickFilter(100000, 1000000)}
              >
                100K-1M
              </Button>
              <Button
                size="xs"
                variant="subtle"
                onClick={() => handleQuickFilter(1000000, null)}
              >
                1M+
              </Button>
            </Group>

            <Divider />

            <Group justify="flex-end">
              <Button size="sm" onClick={handleDone}>
                Done
              </Button>
            </Group>
          </Stack>
        </Menu.Dropdown>
      </Menu>

      {showClearButton && isFiltered && (
        <ActionIcon
          variant="subtle"
          size={16}
          color="gray"
          onClick={handleClear}
          style={{ minWidth: "16px", minHeight: "16px" }}
        >
          <X size={10} />
        </ActionIcon>
      )}
    </Group>
  );
};

export default FollowersRangeFilter;
