import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  Menu,
  Button,
  Group,
  Text,
  Box,
  Loader,
  Center,
  TextInput,
  ScrollArea,
  ActionIcon,
  Avatar,
  Stack,
} from "@mantine/core";

function OptionAvatar({
  option,
  getInitials,
}: {
  option: SelectOption;
  getInitials: (opt: SelectOption) => string;
}) {
  const [imageError, setImageError] = useState(false);
  const showImage = option.imageUrl && !imageError;
  const initials = getInitials(option);
  if (showImage) {
    return (
      <Box
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          overflow: "hidden",
          position: "relative",
          flexShrink: 0,
        }}
      >
        <img
          src={option.imageUrl!}
          alt=""
          onError={() => setImageError(true)}
          style={{
            width: 40,
            height: 40,
            objectFit: "cover",
            display: "block",
          }}
        />
      </Box>
    );
  }
  return (
    <Avatar
      radius="xl"
      size={40}
      color="var(--brand-color)"
      styles={{
        placeholder: {
          fontWeight: 600,
          fontSize: "14px",
        },
      }}
    >
      {initials}
    </Avatar>
  );
}
import {
  ChevronDown,
  Search,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useDebouncedValue } from "@mantine/hooks";

export interface SelectOption {
  value: string;
  label: string;
  /** Optional image URL for avatar (e.g. profile picture) */
  imageUrl?: string | null;
  /** Optional subtitle shown below label (e.g. creator username) */
  subtitle?: string | null;
  /** Optional precomputed initials (e.g. from creator name or title when name is null) */
  initials?: string | null;
}

interface PaginatedSelectProps {
  value: string;
  onChange: (value: string | null) => void;
  placeholder?: string;
  label?: string;
  size?: "xs" | "sm" | "md" | "lg";
  disabled?: boolean;
  // Pagination props
  onLoadMore?: (page: number, search: string) => Promise<SelectOption[]>;
  hasMore?: boolean;
  // Initial options (if provided, will use these instead of onLoadMore)
  options?: SelectOption[];
  // Initial options to show before loading (will be merged with loaded options)
  initialOptions?: SelectOption[];
}

const PaginatedSelect: React.FC<PaginatedSelectProps> = ({
  value,
  onChange,
  placeholder = "Select option",
  label,
  size = "xs",
  disabled = false,
  onLoadMore,
  hasMore = false,
  options: externalOptions,
  initialOptions = [],
}) => {
  const [opened, setOpened] = useState(false);
  const [internalOptions, setInternalOptions] =
    useState<SelectOption[]>(initialOptions);
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch] = useDebouncedValue(searchQuery, 300);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [selectedLabel, setSelectedLabel] = useState<string>("");
  const [hasLoadedInitial, setHasLoadedInitial] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const initialOptionsRef = useRef<SelectOption[]>(initialOptions);

  // Use external options if provided, otherwise use internal state
  const options = externalOptions || internalOptions;

  // Update selected label when value or options change
  useEffect(() => {
    const selectedOption = options.find((opt) => opt.value === value);
    if (selectedOption) {
      setSelectedLabel(selectedOption.label);
    } else if (!value) {
      setSelectedLabel("");
    }
  }, [value, options]);

  const loadOptions = useCallback(
    async (pageNum: number, search: string, append: boolean = false) => {
      if (!onLoadMore) {
        return;
      }

      setIsLoadingMore(true);
      try {
        const newOptions = await onLoadMore(pageNum, search);

        if (append && pageNum > 1) {
          setInternalOptions((prev) => [...prev, ...newOptions]);
        } else {
          // On first load, merge with initial options (avoid duplicates)
          if (pageNum === 1 && initialOptionsRef.current.length > 0) {
            const initialValues = new Set(
              initialOptionsRef.current.map((opt) => opt.value)
            );
            const filteredNewOptions = newOptions.filter(
              (opt) => !initialValues.has(opt.value)
            );
            setInternalOptions([
              ...initialOptionsRef.current,
              ...filteredNewOptions,
            ]);
          } else {
            setInternalOptions(newOptions);
          }
        }
        setPage(pageNum);
        setHasLoadedInitial(true);
      } catch (error) {
        console.error("❌ Error loading options:", error);
      } finally {
        setIsLoadingMore(false);
      }
    },
    [onLoadMore]
  );

  useEffect(() => {
    if (opened && onLoadMore && !hasLoadedInitial) {
      loadOptions(1, "", false);
    }
  }, [opened, onLoadMore, hasLoadedInitial, loadOptions]);

  // Reset when dropdown closes
  useEffect(() => {
    if (!opened) {
      setHasLoadedInitial(false);
      setSearchQuery("");
    }
  }, [opened]);

  // Handle search changes (but not initial open)
  const prevDebouncedSearchRef = useRef<string>("");
  useEffect(() => {
    // Only trigger when debounced search actually changes and we're opened
    if (!opened || !onLoadMore) return;

    const hasSearchChanged = prevDebouncedSearchRef.current !== debouncedSearch;
    if (!hasSearchChanged) return;

    prevDebouncedSearchRef.current = debouncedSearch;

    // Only reload if we've already loaded initial data or if there's a search query
    if (hasLoadedInitial || debouncedSearch !== "") {
      setPage(1);
      setInternalOptions([]);
      loadOptions(1, debouncedSearch, false);
    }
  }, [debouncedSearch, opened, onLoadMore, hasLoadedInitial, loadOptions]);

  const handleLoadMore = useCallback(() => {
    if (hasMore && !isLoadingMore && onLoadMore) {
      loadOptions(page + 1, debouncedSearch, true);
    }
  }, [hasMore, isLoadingMore, onLoadMore, loadOptions, page, debouncedSearch]);

  const handleNextPage = useCallback(() => {
    if (hasMore && !isLoadingMore && onLoadMore) {
      loadOptions(page + 1, debouncedSearch, false);
    }
  }, [hasMore, isLoadingMore, onLoadMore, loadOptions, page, debouncedSearch]);

  const handlePrevPage = useCallback(() => {
    if (page > 1 && !isLoadingMore && onLoadMore) {
      loadOptions(page - 1, debouncedSearch, false);
    }
  }, [page, isLoadingMore, onLoadMore, loadOptions, debouncedSearch]);

  const handleSelect = useCallback(
    (optionValue: string) => {
      onChange(optionValue);
      setOpened(false);
      setSearchQuery(""); // Reset search when closing
    },
    [onChange]
  );

  const handleScrollPositionChange = useCallback(
    (position: { x: number; y: number }) => {
      if (!scrollAreaRef.current) return;

      const viewport = scrollAreaRef.current;
      const scrollHeight = viewport.scrollHeight;
      const clientHeight = viewport.clientHeight;
      const scrollTop = position.y;

      // Load more when scrolled near bottom (with 50px threshold)
      if (scrollHeight - scrollTop - clientHeight < 50) {
        handleLoadMore();
      }
    },
    [handleLoadMore]
  );

  const selectedOption = options.find((opt) => opt.value === value);
  const getButtonText = () => {
    if (!value) {
      return placeholder;
    }
    // Show only the option label (e.g. deal name) in the trigger, not "creator – label"
    return selectedOption?.label ?? (selectedLabel || value);
  };

  const getInitials = (option: SelectOption) => {
    if (option.initials != null && String(option.initials).trim()) {
      return String(option.initials).trim().slice(0, 2).toUpperCase();
    }
    if (option.subtitle) {
      const parts = String(option.subtitle).trim().split(/\s+/);
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase().slice(0, 2);
      }
      return String(option.subtitle).slice(0, 2).toUpperCase();
    }
    const parts = String(option.label || "").trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase().slice(0, 2);
    }
    return String(option.label || "?").slice(0, 2).toUpperCase();
  };

  const buttonHeight = size === "xs" ? 30 : size === "sm" ? 36 : 42;

  return (
    <Box>
      {label && (
        <Text size="sm" fw={500} mb={4} style={{ color: "var(--text-color)" }}>
          {label}
        </Text>
      )}
      <Menu
        opened={opened}
        onChange={setOpened}
        position="bottom-start"
        width="target"
        shadow="md"
        disabled={disabled}
      >
        <Menu.Target>
          <Button
            variant="default"
            size={size}
            styles={{
              root: {
                width: "100%",
                height: buttonHeight,
                fontWeight: 400,
                backgroundColor: "var(--input-bg)",
                borderColor: "var(--border-color)",
                color: value ? "var(--text-color)" : "var(--muted-text)",
                padding: 0,
              },
              inner: {
                justifyContent: "space-between",
                width: "100%",
              },
              section: {
                marginLeft: 0,
                marginRight: 0,
              },
              label: {
                flex: 1,
                textAlign: "left",
                paddingLeft: "12px",
                overflow: "hidden",
              },
            }}
            rightSection={
              <ChevronDown
                size={14}
                style={{
                  transition: "transform 0.2s",
                  transform: opened ? "rotate(180deg)" : "rotate(0deg)",
                  marginRight: "8px",
                }}
              />
            }
            disabled={disabled}
          >
            <Text
              size={size}
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                width: "100%",
              }}
            >
              {getButtonText()}
            </Text>
          </Button>
        </Menu.Target>

        <Menu.Dropdown
          style={{
            backgroundColor: "var(--card-background)",
            borderColor: "var(--border-color)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Search Input */}
          {onLoadMore && (
            <Box
              p="xs"
              style={{ borderBottom: "1px solid var(--border-color)" }}
            >
              <TextInput
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftSection={<Search size={14} />}
                size="xs"
                styles={{
                  input: {
                    backgroundColor: "var(--input-bg)",
                    borderColor: "var(--border-color)",
                    color: "var(--text-color)",
                  },
                }}
              />
            </Box>
          )}

          {/* Options List */}
          <ScrollArea
            onScrollPositionChange={handleScrollPositionChange}
            viewportRef={scrollAreaRef}
          >
            {options.length === 0 && !isLoadingMore ? (
              <Box p="md">
                <Text size="sm" c="dimmed" ta="center">
                  {searchQuery ? "No results found" : "No options available"}
                </Text>
              </Box>
            ) : isLoadingMore && options.length === 0 ? (
              <Center p="md">
                <Group gap="xs">
                  <Loader size="xs" />
                  <Text size="xs" c="dimmed">
                    Loading...
                  </Text>
                </Group>
              </Center>
            ) : (
              <>
                {options.map((option) => {
                  const showRichOption =
                    option.imageUrl != null ||
                    option.subtitle != null ||
                    option.initials != null;
                  return (
                    <Menu.Item
                      key={option.value}
                      onClick={() => handleSelect(option.value)}
                      style={{
                        color: "var(--text-color)",
                        backgroundColor:
                          value === option.value
                            ? "var(--hover-background)"
                            : undefined,
                      }}
                      rightSection={
                        value === option.value ? (
                          <Check size={14} color="var(--brand-color)" />
                        ) : undefined
                      }
                    >
                      {showRichOption ? (
                        <Group gap="sm" wrap="nowrap">
                          <OptionAvatar
                            option={option}
                            getInitials={getInitials}
                          />
                          <Stack gap={2} style={{ flex: 1, minWidth: 0 }}>
                            <Text size="sm" fw={600} lineClamp={1}>
                              {option.subtitle || option.label}
                            </Text>
                            {option.subtitle != null && option.label ? (
                              <Text
                                size="xs"
                                c="dimmed"
                                lineClamp={1}
                                style={{
                                  color: "var(--muted-text)",
                                }}
                              >
                                {option.label}
                              </Text>
                            ) : null}
                          </Stack>
                        </Group>
                      ) : (
                        <Text size="sm">{option.label}</Text>
                      )}
                    </Menu.Item>
                  );
                })}
              </>
            )}

            {/* Loading indicator */}
            {isLoadingMore && (
              <Center p="md">
                <Group gap="xs">
                  <Loader size="xs" />
                  <Text size="xs" c="dimmed">
                    Loading more...
                  </Text>
                </Group>
              </Center>
            )}
          </ScrollArea>

          {/* Pagination controls - outside ScrollArea for better UX */}
          {onLoadMore && options.length > 0 && (
            <Box p="xs" style={{ borderTop: "1px solid var(--border-color)" }}>
              <Group justify="space-between" align="center">
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  disabled={page === 1 || isLoadingMore}
                  onClick={handlePrevPage}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </ActionIcon>
                <Text size="xs" c="dimmed">
                  Page {page}
                </Text>
                <ActionIcon
                  size="sm"
                  variant="subtle"
                  disabled={!hasMore || isLoadingMore}
                  onClick={handleNextPage}
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </ActionIcon>
              </Group>
            </Box>
          )}
        </Menu.Dropdown>
      </Menu>
    </Box>
  );
};

export default PaginatedSelect;
