import React, { useState, useEffect } from "react";
import {
  Menu,
  Button,
  Checkbox,
  Group,
  Badge,
  Text,
  ActionIcon,
  Box,
  Divider,
  Loader,
  Center,
  TextInput,
} from "@mantine/core";
import { Filter, X, Search } from "lucide-react";
import { useDebouncedValue } from "@mantine/hooks";

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface PaginatedFilterDropdownProps {
  selectedValues: string[];
  onChange: (selectedValues: string[]) => void;
  placeholder?: string;
  allowMultiple?: boolean;
  size?: "xs" | "sm" | "md" | "lg";
  showClearButton?: boolean;
  // Pagination props
  onLoadMore?: (page: number, search: string) => Promise<FilterOption[]>;
  hasMore?: boolean;
  loading?: boolean;
  // Initial options (if provided, will use these instead of onLoadMore)
  options?: FilterOption[];
}

const PaginatedFilterDropdown: React.FC<PaginatedFilterDropdownProps> = ({
  selectedValues,
  onChange,
  placeholder = "All",
  allowMultiple = true,
  size = "xs",
  showClearButton = true,
  onLoadMore,
  hasMore = false,
  options: externalOptions,
}) => {
  const [opened, setOpened] = useState(false);
  const [internalOptions, setInternalOptions] = useState<FilterOption[]>([]);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch] = useDebouncedValue(searchQuery, 300);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  // Map to store labels for selected values (so we can show names even when options change)
  const [selectedLabelsMap, setSelectedLabelsMap] = useState<
    Map<string, string>
  >(new Map());

  // Use external options if provided, otherwise use internal state
  const options = externalOptions || internalOptions;

  // Update selectedLabelsMap whenever options change
  useEffect(() => {
    setSelectedLabelsMap((prevMap) => {
      const newMap = new Map(prevMap);
      options.forEach((opt) => {
        if (selectedValues.includes(opt.value)) {
          newMap.set(opt.value, opt.label);
        }
      });
      return newMap;
    });
  }, [options, selectedValues]);

  // Load initial data when dropdown opens
  useEffect(() => {
    if (opened && onLoadMore && internalOptions.length === 0) {
      loadOptions(1, "");
    }
  }, [opened]);

  // Handle search changes
  useEffect(() => {
    if (opened && onLoadMore) {
      setPage(1);
      setInternalOptions([]);
      loadOptions(1, debouncedSearch);
    }
  }, [debouncedSearch, opened]);

  const loadOptions = async (pageNum: number, search: string) => {
    if (!onLoadMore) return;

    setIsLoadingMore(true);
    try {
      const newOptions = await onLoadMore(pageNum, search);
      if (pageNum === 1) {
        setInternalOptions(newOptions);
      } else {
        setInternalOptions((prev) => [...prev, ...newOptions]);
      }
      setPage(pageNum);
    } catch (error) {
      console.error("Error loading options:", error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleLoadMore = () => {
    if (hasMore && !isLoadingMore) {
      loadOptions(page + 1, debouncedSearch);
    }
  };

  const handleToggle = (value: string) => {
    if (allowMultiple) {
      const newValues = selectedValues.includes(value)
        ? selectedValues.filter((v) => v !== value)
        : [...selectedValues, value];
      onChange(newValues);
    } else {
      onChange(selectedValues.includes(value) ? [] : [value]);
    }
  };

  const handleSelectAll = () => {
    // Select all currently loaded options
    // Note: if hasMore is true, not all items may be loaded yet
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
      // First try to get from selectedLabelsMap, then from current options, fallback to value
      const label =
        selectedLabelsMap.get(selectedValues[0]) ||
        options.find((opt) => opt.value === selectedValues[0])?.label ||
        selectedValues[0];
      return label;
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
        closeOnItemClick={false}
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
            minWidth: "250px",
          }}
        >
          {/* Search input */}
          {onLoadMore && (
            <>
              <Box p="xs">
                <TextInput
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.currentTarget.value)}
                  size="xs"
                  leftSection={<Search size={14} />}
                  rightSection={
                    searchQuery && (
                      <ActionIcon
                        size="xs"
                        variant="subtle"
                        onClick={() => setSearchQuery("")}
                      >
                        <X size={12} />
                      </ActionIcon>
                    )
                  }
                />
              </Box>
              <Divider />
            </>
          )}

          {/* Header with select/clear buttons */}
          {allowMultiple && (
            <>
              <Group justify="space-between" p="xs">
                <Text size="xs" fw={600}>
                  {selectedValues.length} of {options.length}
                  {hasMore && "+"} selected
                </Text>
                <Group gap={4}>
                  <Button
                    variant="subtle"
                    size="xs"
                    onClick={handleSelectAll}
                    disabled={selectedValues.length === options.length}
                    style={{ fontSize: "10px", height: "20px" }}
                  >
                    {hasMore ? "All loaded" : "All"}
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

          {/* Options list */}
          {isLoadingMore && options.length === 0 ? (
            <Center p="md">
              <Loader size="sm" />
            </Center>
          ) : options.length === 0 ? (
            <Center p="md">
              <Text size="sm" c="dimmed">
                No options found
              </Text>
            </Center>
          ) : (
            <>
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

              {/* Load more button */}
              {hasMore && onLoadMore && (
                <>
                  <Divider />
                  <Box p="xs">
                    <Button
                      variant="subtle"
                      size="xs"
                      fullWidth
                      onClick={handleLoadMore}
                      loading={isLoadingMore}
                    >
                      Load More
                    </Button>
                  </Box>
                </>
              )}
            </>
          )}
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

export default PaginatedFilterDropdown;
