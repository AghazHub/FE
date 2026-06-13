"use client";
import React from "react";
import { MultiSelect, MultiSelectProps } from "@mantine/core";

interface FormMultiSelectProps extends Omit<MultiSelectProps, "styles"> {
  label?: string;
  placeholder?: string;
  required?: boolean;
  error?: string | boolean;
}

const FormMultiSelect: React.FC<FormMultiSelectProps> = ({
  label,
  placeholder,
  required,
  error,
  ...props
}) => {
  return (
    <MultiSelect
      label={label}
      placeholder={placeholder}
      required={required}
      error={error}
      {...props}
      styles={{
        label: {
          fontWeight: 500,
          marginBottom: "8px",
          color: "#000000",
        },
        input: {
          backgroundColor: "#ffffff",
          color: "#000000",
          borderColor: "#dee2e6",
          "&:focus": {
            borderColor: "#000000",
          },
          "&:hover": {
            borderColor: "#adb5bd",
          },
        },
        pill: {
          backgroundColor: "#e9ecef",
          color: "#000000",
          border: "1px solid #dee2e6",
        },
        pillsList: {
          gap: "4px",
        },
        dropdown: {
          backgroundColor: "#ffffff",
          border: "1px solid #dee2e6",
        },
        option: {
          color: "#000000",
          backgroundColor: "#ffffff",
          "&[dataHovered]": {
            backgroundColor: "#f8f9fa",
            color: "#000000",
          },
          "&[dataSelected]": {
            backgroundColor: "#e9ecef",
            color: "#000000",
            "&:hover": {
              backgroundColor: "#dee2e6",
            },
          },
        },
      }}
    />
  );
};

export default FormMultiSelect;
