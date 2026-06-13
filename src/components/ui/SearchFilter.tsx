import React from "react";
import { TextInput, ActionIcon } from "@mantine/core";
import { Search, X } from "lucide-react";

interface SearchFilterProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  size?: "xs" | "sm" | "md" | "lg";
}

const SearchFilter: React.FC<SearchFilterProps> = ({
  value,
  onChange,
  placeholder = "Search...",
  size = "xs",
}) => {
  const handleClear = () => {
    onChange("");
  };

  return (
    <TextInput
      size={size}
      value={value}
      onChange={(event) => onChange(event.currentTarget.value)}
      placeholder={placeholder}
      leftSection={<Search size={12} />}
      rightSection={
        value ? (
          <ActionIcon
            size="xs"
            variant="subtle"
            onClick={handleClear}
            style={{ minWidth: "16px", minHeight: "16px" }}
          >
            <X size={10} />
          </ActionIcon>
        ) : null
      }
      style={{
        fontSize: "13px",
        height: "24px",
        fontWeight: 500,
      }}
      styles={{
        input: {
          fontSize: "11px",
          height: "24px",
          minHeight: "24px",
          paddingLeft: "24px",
          paddingRight: value ? "24px" : "8px",
        },
      }}
    />
  );
};

export default SearchFilter;
