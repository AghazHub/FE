"use client";
import React from "react";
import { Select, SelectProps } from "@mantine/core";

interface FormSelectProps extends Omit<SelectProps, "styles"> {
  label?: string;
  placeholder?: string;
  required?: boolean;
  error?: string | boolean;
}

const FormSelect: React.FC<FormSelectProps> = ({
  label,
  placeholder,
  required,
  error,
  ...props
}) => {
  return (
    <Select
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

export default FormSelect;
