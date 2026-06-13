import React, { useState } from "react";
import {
  Menu,
  Button,
  Checkbox,
  Group,
  Text,
  ActionIcon,
  Divider,
} from "@mantine/core";
import { Filter, X } from "lucide-react";

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterDropdownProps {
  options: FilterOption[];
  selectedValues: string[];
  onChange: (selectedValues: string[]) => void;
  placeholder?: string;
  allowMultiple?: boolean;
  size?: "xs" | "sm" | "md" | "lg";
  showClearButton?: boolean;
}

const FilterDropdown: React.FC<FilterDropdownProps> = ({
  options,
  selectedValues,
  onChange,
  placeholder = "All",
  allowMultiple = true,
  size = "xs",
  showClearButton = true,
}) => {
  const [opened, setOpened] = useState(false);

  const handleToggle = (value: string) => {
    if (allowMultiple) {
      const newValues = selectedValues.includes(value)
        ? selectedValues.filter((v) => v !== value)
        : [...selectedValues, value];
      onChange(newValues);
    } else {
      const newValues = selectedValues.includes(value) ? [] : [value];
      onChange(newValues);
    }
  };

  const handleSelectAll = () => {
    onChange(options.map((option) => option.value));
  };

  const handleClearAll = () => {
    onChange([]);
  };

  const getButtonText = () => {
    if (selectedValues.length === 0) {
      return placeholder;
    }
    if (selectedValues.length === 1) {
      const option = options.find((opt) => opt.value === selectedValues[0]);
      return option?.label || selectedValues[0];
    }
    return `${selectedValues.length} selected`;
  };

  const isFiltered = selectedValues.length > 0;

  return (
    <Group gap={4} align="center">
      <Menu
        opened={opened}
        onChange={setOpened}
        shadow="md"
        position="bottom-start"
      >
        <Menu.Target>
          <Button
            variant={isFiltered ? "filled" : "subtle"}
            color={isFiltered ? "blue" : "gray"}
            size={size}
            rightSection={<Filter size={12} />}
            style={{
              fontSize: "11px",
              height: "24px",
              paddingLeft: "8px",
              paddingRight: "8px",
            }}
          >
            {getButtonText()}
          </Button>
        </Menu.Target>

        <Menu.Dropdown
          style={{
            backgroundColor: "var(--card-background)",
            borderColor: "var(--border-color)",
            maxHeight: "400px",
            overflowY: "auto",
          }}
        >
          {allowMultiple && (
            <>
              <Group justify="space-between" p="xs">
                <Text size="xs" fw={600}>
                  {selectedValues.length} of {options.length} selected
                </Text>
                <Group gap={4}>
                  <Button
                    variant="subtle"
                    size="xs"
                    onClick={handleSelectAll}
                    disabled={selectedValues.length === options.length}
                    style={{ fontSize: "10px", height: "20px" }}
                  >
                    All
                  </Button>
                  <Button
                    variant="subtle"
                    size="xs"
                    onClick={handleClearAll}
                    disabled={selectedValues.length === 0}
                    style={{ fontSize: "10px", height: "20px" }}
                  >
                    None
                  </Button>
                </Group>
              </Group>
              <Divider />
            </>
          )}

          {options.map((option) => (
            <Menu.Item
              key={option.value}
              onClick={() => handleToggle(option.value)}
              style={{
                padding: "8px 12px",
                backgroundColor: selectedValues.includes(option.value)
                  ? "var(--purple-light-bg)"
                  : "transparent",
              }}
            >
              <Group justify="space-between" w="100%">
                <Group gap="sm">
                  {allowMultiple && (
                    <Checkbox
                      checked={selectedValues.includes(option.value)}
                      readOnly
                      size="sm"
                    />
                  )}
                  <Text size="sm">{option.label}</Text>
                </Group>
              </Group>
            </Menu.Item>
          ))}
        </Menu.Dropdown>
      </Menu>

      {showClearButton && isFiltered && (
        <ActionIcon
          variant="subtle"
          size={16}
          color="gray"
          onClick={handleClearAll}
          style={{ minWidth: "16px", minHeight: "16px" }}
        >
          <X size={10} />
        </ActionIcon>
      )}
    </Group>
  );
};

export default FilterDropdown;
