"use client";

import React, { useEffect, useRef } from "react";
import { Text } from "@mantine/core";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  parseDateOnly,
  toDateOnlyOrEmpty,
} from "@/utils/dateOnly";

interface DateOnlyPickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  minDate?: Date;
  inputStyle?: React.CSSProperties;
  popperZIndex?: number;
  inputClassName?: string;
  wrapperClassName?: string;
  labelStyle?: React.CSSProperties;
}

export function DateOnlyPicker({
  label,
  value,
  onChange,
  placeholder = "Select date",
  required = false,
  error,
  minDate,
  inputStyle,
  popperZIndex = 99999,
  inputClassName = "date-only-picker__input",
  wrapperClassName = "date-only-picker__wrapper",
  labelStyle,
}: DateOnlyPickerProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const selectedDate = parseDateOnly(value);

  useEffect(() => {
    if (!inputStyle || !wrapperRef.current) return;

    const inputElement = wrapperRef.current.querySelector(
      `.${inputClassName.split(" ").join(".")}`,
    ) as HTMLInputElement | null;

    if (inputElement) {
      Object.assign(inputElement.style, inputStyle);
    }
  }, [inputClassName, inputStyle]);

  return (
    <div ref={wrapperRef} style={{ position: "relative", width: "100%" }}>
      <Text size="sm" fw={500} mb={5} style={labelStyle}>
        {label} {required && <span style={{ color: "red" }}>*</span>}
      </Text>
      <DatePicker
        selected={selectedDate}
        onChange={(date) => onChange(toDateOnlyOrEmpty(date))}
        dateFormat="MMMM d, yyyy"
        placeholderText={placeholder}
        className={inputClassName}
        minDate={minDate}
        wrapperClassName={wrapperClassName}
        popperContainer={({ children }) => (
          <div style={{ zIndex: popperZIndex }}>{children}</div>
        )}
      />
      {error && (
        <Text size="xs" c="red" mt={5}>
          {error}
        </Text>
      )}

      <style>{`
        .${wrapperClassName} {
          width: 100%;
          display: block;
        }
        .${inputClassName} {
          width: 100% !important;
          padding: 8px 12px;
          border: 1px solid var(--border-color, var(--mantine-color-gray-4));
          border-radius: 4px;
          font-size: 14px;
          background: var(--surface-color, var(--card-background, #ffffff));
          color: var(--text-color, #1f2937);
          transition: border-color 0.2s ease;
          box-sizing: border-box;
        }
        .${inputClassName}:focus {
          outline: none;
          border-color: var(--brand-color, var(--mantine-color-blue-6));
          box-shadow: 0 0 0 2px rgba(34, 139, 230, 0.1);
        }
        .react-datepicker__triangle {
          display: none;
        }
        .react-datepicker {
          border: 1px solid var(--border-color, var(--mantine-color-gray-4));
          border-radius: 8px;
          box-shadow: 0 4px 12px var(--shadow-color, rgba(0, 0, 0, 0.12));
          font-family: inherit;
          background-color: var(--surface-color, var(--card-background, #ffffff));
          color: var(--text-color, #1f2937);
        }
        .react-datepicker__header {
          background-color: var(--surface-color, var(--card-background, #ffffff));
          border-bottom: 1px solid var(--border-color, var(--mantine-color-gray-3));
          border-radius: 8px 8px 0 0;
        }
        .react-datepicker__current-month {
          color: var(--text-color, #1f2937);
          font-weight: 600;
        }
        .react-datepicker__day-name {
          color: var(--muted-text-color, var(--muted-text, #6b7280));
        }
        .react-datepicker__day {
          color: var(--text-color, #1f2937);
        }
        .react-datepicker__day--selected {
          background-color: var(--brand-color, var(--mantine-color-blue-6));
          color: white;
        }
        .react-datepicker__day:hover {
          background-color: var(--hover-background, rgba(34, 139, 230, 0.08));
        }
      `}</style>
    </div>
  );
}
