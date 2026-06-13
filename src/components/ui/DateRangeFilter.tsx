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
} from "@mantine/core";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { Calendar, X } from "lucide-react";

interface DateRange {
  from: Date | null;
  to: Date | null;
}

interface DateRangeFilterProps {
  value: DateRange;
  onChange: (value: DateRange) => void;
  placeholder?: string;
  size?: "xs" | "sm" | "md" | "lg";
  showClearButton?: boolean;
}

const DateRangeFilter: React.FC<DateRangeFilterProps> = ({
  value,
  onChange,
  placeholder = "All Dates",
  size = "xs",
  showClearButton = true,
}) => {
  const [opened, setOpened] = useState(false);
  // Temporary state to hold values until Done is clicked
  const [tempFrom, setTempFrom] = useState<Date | null>(value.from);
  const [tempTo, setTempTo] = useState<Date | null>(value.to);

  // Update temp state when dropdown opens
  React.useEffect(() => {
    if (opened) {
      setTempFrom(value.from);
      setTempTo(value.to);
    }
  }, [opened, value.from, value.to]);

  const handleClear = () => {
    setTempFrom(null);
    setTempTo(null);
    onChange({ from: null, to: null });
    setOpened(false);
  };

  const handleFromDateChange = (date: Date | null) => {
    setTempFrom(date);
  };

  const handleToDateChange = (date: Date | null) => {
    setTempTo(date);
  };

  const handleDone = () => {
    onChange({ from: tempFrom, to: tempTo });
    setOpened(false);
  };

  const getButtonText = () => {
    if (!value.from && !value.to) {
      return placeholder;
    }

    if (value.from && value.to) {
      return `${value.from.toLocaleDateString()} - ${value.to.toLocaleDateString()}`;
    }

    if (value.from) {
      return `From ${value.from.toLocaleDateString()}`;
    }

    if (value.to) {
      return `To ${value.to.toLocaleDateString()}`;
    }

    return placeholder;
  };

  const isFiltered = value.from !== null || value.to !== null;

  return (
    <Group gap={4} align="center">
      <Menu
        opened={opened}
        onChange={setOpened}
        shadow="md"
        width={300}
        position="bottom"
      >
        <Menu.Target>
          <Button
            variant={isFiltered ? "filled" : "subtle"}
            color={isFiltered ? "blue" : "gray"}
            size={size}
            rightSection={<Calendar size={12} />}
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
                Filter by Date Range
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
                  From Date
                </Text>
                <DatePicker
                  selected={tempFrom}
                  onChange={handleFromDateChange}
                  maxDate={tempTo || undefined}
                  dateFormat="MMM d, yyyy"
                  placeholderText="Select from date"
                  className="mantine-date-picker-small"
                  wrapperClassName="date-picker-wrapper"
                  popperContainer={({ children }) => (
                    <div style={{ zIndex: 9999 }}>{children}</div>
                  )}
                />
              </div>

              <div>
                <Text size="xs" mb={4}>
                  To Date
                </Text>
                <DatePicker
                  selected={tempTo}
                  onChange={handleToDateChange}
                  minDate={tempFrom || undefined}
                  dateFormat="MMM d, yyyy"
                  placeholderText="Select to date"
                  className="mantine-date-picker-small"
                  wrapperClassName="date-picker-wrapper"
                  popperContainer={({ children }) => (
                    <div style={{ zIndex: 9999 }}>{children}</div>
                  )}
                />
              </div>
            </Stack>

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

      <style jsx global>{`
        .date-picker-wrapper .mantine-date-picker-small {
          width: 100% !important;
          font-size: 12px !important;
          height: 28px !important;
          padding: 4px 8px !important;
          border: 1px solid var(--border-color) !important;
          border-radius: 4px !important;
          background-color: var(--card-background) !important;
          color: var(--text-color) !important;
        }

        .date-picker-wrapper .mantine-date-picker-small:focus {
          border-color: var(--brand-color) !important;
          outline: none !important;
        }
      `}</style>
    </Group>
  );
};

export default DateRangeFilter;
