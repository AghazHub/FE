"use client";
import React, { useState, useMemo } from "react";
import {
  Table as MantineTable,
  ScrollArea,
  Text,
  useMantineTheme,
  Group,
  ActionIcon,
  Button,
  Box,
} from "@mantine/core";
import {
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  Filter,
  X,
} from "lucide-react";
import { useThemeStore } from "@/stores/themeStore";

interface Column<T> {
  accessor: keyof T | string;
  Header: string | React.ReactNode;
  headerStyle?: React.CSSProperties;
  cell: (row: T) => React.ReactNode;
  style?: React.CSSProperties;
  filter?: React.ReactNode;
  sortable?: boolean;
  sortKey?: keyof T | string;
  sortFn?: (a: T, b: T) => number;
}

interface TableProps<T> {
  columns: Column<T>[];
  data?: T[];
  minWidth?: string;
  noDataMessage?: string;
  onRowClick?: (row: T) => void;
  height?: string | number;
  showFilters?: boolean;
  onToggleFilters?: () => void;
  hasActiveFilters?: boolean;
  hideFilterToggle?: boolean; // Option to hide the built-in filter toggle
  disableHoverFilters?: boolean; // Disable hover to open/close filters
  // External sorting props
  externalSort?: boolean;
  onSort?: (
    sortKey: string,
    direction: "asc" | "desc" | null,
    isMultiSort?: boolean
  ) => void;
  currentSort?: { key: string; direction: "asc" | "desc" } | null;
  // Multi-column sorting support
  currentSorts?: Array<{ key: string; direction: "asc" | "desc" }>;
}

const Table = <T extends { id: any }>({
  columns,
  data = [],
  minWidth,
  noDataMessage = "No data found.",
  onRowClick,
  height = "calc(100vh - 70px)",
  showFilters = false,
  onToggleFilters,
  hasActiveFilters = false,
  hideFilterToggle = false,
  disableHoverFilters = false,
  externalSort = false,
  onSort,
  currentSort = null,
  currentSorts = [],
}: TableProps<T>) => {
  const { theme } = useThemeStore();
  const mantineTheme = useMantineTheme();

  // Sorting state
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T | string | null;
    direction: "asc" | "desc";
  }>({ key: null, direction: "asc" });

  // Hover handlers for filters
  const handleHeaderHover = () => {
    if (disableHoverFilters) return;
    if (onToggleFilters && !showFilters) {
      onToggleFilters();
    }
  };

  const handleHeaderLeave = () => {
    if (disableHoverFilters) return;

    // Check if any sorting is active
    const hasSorting =
      sortConfig.key !== null || // Internal sorting
      currentSort !== null || // External single-column sorting
      (currentSorts && currentSorts.length > 0); // External multi-column sorting

    // Only hide filters if no filters are active AND no sorting is active
    if (onToggleFilters && showFilters && !hasActiveFilters && !hasSorting) {
      onToggleFilters();
    }
  };

  // Helper function to get nested values
  const getNestedValue = (obj: any, path: string): any => {
    return path.split(".").reduce((value, key) => value?.[key], obj);
  };

  // Sort data based on current sort config
  const sortedData = useMemo(() => {
    // Handle undefined or null data
    if (!data) return [];
    // Skip client-side sorting when using external sorting
    if (externalSort) return data;
    if (!sortConfig.key) return data;

    const sortableColumn = columns.find(
      (col) => (col.sortKey || col.accessor) === sortConfig.key
    );

    return [...data].sort((a, b) => {
      // Use custom sort function if provided
      if (sortableColumn?.sortFn) {
        const result = sortableColumn.sortFn(a, b);
        return sortConfig.direction === "desc" ? -result : result;
      }

      // Default sorting logic
      const aValue = getNestedValue(a, sortConfig.key as string);
      const bValue = getNestedValue(b, sortConfig.key as string);

      // Handle null/undefined values
      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;

      // Handle different data types
      if (typeof aValue === "string" && typeof bValue === "string") {
        const result = aValue.toLowerCase().localeCompare(bValue.toLowerCase());
        return sortConfig.direction === "desc" ? -result : result;
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        const result = aValue - bValue;
        return sortConfig.direction === "desc" ? -result : result;
      }

      // Handle dates
      if (aValue instanceof Date && bValue instanceof Date) {
        const result = aValue.getTime() - bValue.getTime();
        return sortConfig.direction === "desc" ? -result : result;
      }

      // Convert to string and compare
      const result = String(aValue)
        .toLowerCase()
        .localeCompare(String(bValue).toLowerCase());
      return sortConfig.direction === "desc" ? -result : result;
    });
  }, [data, sortConfig, columns, externalSort]);

  // Handle sort click
  const handleSort = (column: Column<T>, event?: React.MouseEvent) => {
    if (!column.sortable) return;

    const sortKey = column.sortKey || column.accessor;
    const isMultiSort = event?.ctrlKey || event?.metaKey;
    const isSingleSort = !isMultiSort; // Single-sort is the default

    if (externalSort && onSort) {
      // External sorting mode - delegate to parent
      // Find current state - check both multi-column and single-column sorting
      let currentDirection: "asc" | "desc" | null | undefined;

      if (currentSorts && currentSorts.length > 0) {
        // Multi-column sorting
        const currentColumnSort = currentSorts.find((s) => s.key === sortKey);
        currentDirection = currentColumnSort?.direction;
      } else if (currentSort && currentSort.key === sortKey) {
        // Single-column sorting
        currentDirection = currentSort.direction;
      }

      let newDirection: "asc" | "desc" | null;

      if (currentDirection) {
        // Column is currently sorted - cycle through states: asc → desc → none
        if (currentDirection === "asc") {
          newDirection = "desc";
        } else {
          newDirection = null; // Remove sort
        }
      } else {
        newDirection = "asc";
      }

      onSort(sortKey as string, newDirection, isMultiSort);
    } else {
      // Internal sorting mode - 3-state cycling
      if (sortConfig.key === sortKey) {
        // Cycle through: asc → desc → none
        if (sortConfig.direction === "asc") {
          setSortConfig({ key: sortKey, direction: "desc" });
        } else {
          setSortConfig({ key: null, direction: "asc" }); // Remove sort
        }
      } else {
        // Set new sort key
        setSortConfig({ key: sortKey, direction: "asc" });
      }
    }
  };

  // Get sort icon for column
  const getSortIcon = (column: Column<T>) => {
    if (!column.sortable) return null;

    const sortKey = column.sortKey || column.accessor;

    // Check if this column is active in external multi-column sorting
    if (externalSort && currentSorts && currentSorts.length > 0) {
      const columnSort = currentSorts.find((s) => s.key === sortKey);
      if (columnSort) {
        return columnSort.direction === "asc" ? (
          <ChevronUp size={14} />
        ) : (
          <ChevronDown size={14} />
        );
      }
      return <ChevronsUpDown size={14} opacity={0.5} />;
    }

    // Fallback to single sort (currentSort or internal sortConfig)
    const activeSort = externalSort ? currentSort : sortConfig;
    const isActive = activeSort?.key === sortKey;

    if (isActive) {
      return activeSort.direction === "asc" ? (
        <ChevronUp size={14} />
      ) : (
        <ChevronDown size={14} />
      );
    }

    return <ChevronsUpDown size={14} opacity={0.5} />;
  };

  // Check if any column has filters
  const hasFilters = columns.some((col) => col.filter);

  const isDark = theme === "dark";

  const themeStyles = {
    cardBackground: "var(--gray-background)",
    hoverBackground: isDark
      ? mantineTheme.colors.dark[5]
      : mantineTheme.colors.gray[0],
    mutedText: isDark
      ? mantineTheme.colors.dark[2]
      : mantineTheme.colors.gray[6],
    textColor: isDark
      ? mantineTheme.colors.dark[0]
      : mantineTheme.colors.gray[9],
  };

  return (
    <Box className="business-table-shell">
      {/* Filter Toggle Button - Show when filters are available */}
      {hasFilters && onToggleFilters && !hideFilterToggle && (
        <Group justify="flex-end" mb="sm">
          <Button
            variant={
              showFilters ? "filled" : hasActiveFilters ? "light" : "subtle"
            }
            size="sm"
            leftSection={showFilters ? <X size={16} /> : <Filter size={16} />}
            onClick={onToggleFilters}
            color={showFilters || hasActiveFilters ? "blue" : "gray"}
            style={{
              fontWeight: hasActiveFilters ? 600 : 500,
            }}
          >
            {showFilters
              ? "Hide Filters"
              : hasActiveFilters
              ? "Show Filters (Active)"
              : "Show Filters"}
          </Button>
        </Group>
      )}

      {/* Legacy Filter Toggle - For tables without column filters */}
      {!hasFilters && onToggleFilters && !hideFilterToggle && (
        <Group justify="flex-end" mb="xs">
          <Button
            variant={
              showFilters ? "filled" : hasActiveFilters ? "light" : "subtle"
            }
            size="xs"
            leftSection={showFilters ? <X size={14} /> : <Filter size={14} />}
            onClick={onToggleFilters}
            color={showFilters || hasActiveFilters ? "blue" : "gray"}
            style={{
              fontWeight: hasActiveFilters ? 600 : 400,
            }}
          >
            {showFilters
              ? "Hide Filters"
              : hasActiveFilters
              ? "Show Filters (Active)"
              : "Show Filters"}
          </Button>
        </Group>
      )}

      <ScrollArea
        className="business-table-scroll"
        h={height}
        type="auto"
        scrollbarSize={8}
        offsetScrollbars
      >
        <MantineTable
          className="business-table"
          stickyHeader
          stickyHeaderOffset={0}
          style={{ minWidth: minWidth }}
          styles={{
            table: {
              backgroundColor: themeStyles.cardBackground,
            },
            th: {
              backgroundColor: themeStyles.cardBackground,
              color: themeStyles.mutedText,
              padding: "15px 14px",
              fontSize: "14px",
              fontWeight: 500,
              position: "relative",
              "&:hover": {
                backgroundColor: isDark
                  ? mantineTheme.colors.dark[5]
                  : mantineTheme.colors.gray[0],
              },
            },
            td: {
              padding: "8px 12px",
              fontSize: "14px",
              color: themeStyles.textColor,
            },
            tr: {
              cursor: onRowClick ? "pointer" : "default",
              "&:hover": {
                backgroundColor: themeStyles.hoverBackground,
              },
            },
          }}
        >
          <MantineTable.Thead
            onMouseEnter={handleHeaderHover}
            onMouseLeave={handleHeaderLeave}
          >
            <MantineTable.Tr>
              {columns.map((col, index) => (
                <MantineTable.Th
                  key={index}
                  className={
                    col.style?.position === "sticky"
                      ? "business-table-sticky-right"
                      : undefined
                  }
                  style={{
                    ...col.style,
                    ...col.headerStyle,
                    cursor: col.sortable ? "pointer" : "default",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "row",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      minHeight: "24px",
                    }}
                  >
                    {/* Header text */}
                    <div
                      onClick={(event) =>
                        col.sortable ? handleSort(col, event) : undefined
                      }
                      style={{
                        cursor: col.sortable ? "pointer" : "default",
                        userSelect: "none",
                        fontWeight: 500,
                        flex: 1,
                      }}
                    >
                      {col.Header}
                    </div>

                    {/* Filter and Sort controls container - always reserve space */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: "4px",
                        minWidth:
                          col.filter && col.sortable
                            ? "auto"
                            : col.sortable
                            ? "24px"
                            : "0px",
                        visibility:
                          showFilters || col.sortable ? "visible" : "hidden",
                      }}
                    >
                      {/* Filter UI */}
                      {col.filter && (
                        <div
                          style={{
                            fontSize: "12px",
                            opacity: showFilters ? 1 : 0,
                            transition: "opacity 0.15s ease-in-out",
                            pointerEvents: showFilters ? "auto" : "none",
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {col.filter}
                        </div>
                      )}

                      {/* Sort icon */}
                      {col.sortable && (
                        <ActionIcon
                          variant="subtle"
                          size="xs"
                          onClick={(event) => handleSort(col, event)}
                          style={{
                            opacity: showFilters ? 1 : 0,
                            transition: "opacity 0.15s ease-in-out",
                          }}
                          color={(() => {
                            const sortKey = col.sortKey || col.accessor;
                            // Check multi-column sorts first
                            if (
                              externalSort &&
                              currentSorts &&
                              currentSorts.length > 0
                            ) {
                              return currentSorts.some((s) => s.key === sortKey)
                                ? "blue"
                                : "gray";
                            }
                            // Fallback to single sort
                            const activeSort = externalSort
                              ? currentSort
                              : sortConfig;
                            return activeSort?.key === sortKey
                              ? "blue"
                              : "gray";
                          })()}
                        >
                          {getSortIcon(col)}
                        </ActionIcon>
                      )}
                    </div>
                  </div>
                </MantineTable.Th>
              ))}
            </MantineTable.Tr>
          </MantineTable.Thead>
          <MantineTable.Tbody>
            {sortedData.length > 0 ? (
              sortedData.map((row) => (
                <MantineTable.Tr
                  className="business-table-row"
                  key={row.id}
                  onClick={
                    onRowClick
                      ? (e) => {
                          const target = e.target as HTMLElement;
                          if (target.closest('button, [role="button"], a')) {
                            return;
                          }
                          onRowClick(row);
                        }
                      : undefined
                  }
                >
                  {columns.map((col, index) => (
                    <MantineTable.Td
                      key={index}
                      className={
                        col.style?.position === "sticky"
                          ? "business-table-sticky-right"
                          : undefined
                      }
                      style={col.style}
                    >
                      {col.cell(row)}
                    </MantineTable.Td>
                  ))}
                </MantineTable.Tr>
              ))
            ) : (
              <MantineTable.Tr className="business-table-row">
                <MantineTable.Td
                  colSpan={columns.length}
                  style={{ textAlign: "left", padding: "20px" }}
                >
                  <Text c="dimmed">{noDataMessage}</Text>
                </MantineTable.Td>
              </MantineTable.Tr>
            )}
          </MantineTable.Tbody>
        </MantineTable>
      </ScrollArea>
    </Box>
  );
};

export default Table;
