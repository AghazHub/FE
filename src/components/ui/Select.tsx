"use client";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
  color?: string;
}

interface CustomSelectProps {
  value: string;
  onChange: (value: string | null) => void;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  size?: "xs" | "sm" | "md" | "lg";
  style?: React.CSSProperties;
  className?: string;
}

const Select: React.FC<CustomSelectProps> = ({
  value,
  onChange,
  options,
  placeholder = "Select option",
  disabled = false,
  size = "md",
  style,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  // CHANGE 1: Update the state type to be more flexible
  const [dropdownPosition, setDropdownPosition] = useState<{
    top?: number | "auto";
    bottom?: number | "auto";
    left?: number;
    width?: number;
  } | null>(null);
  const selectRef = useRef<HTMLDivElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  // CHANGE 2: Refactor this function to be dynamic
  const updateDropdownPosition = () => {
    if (selectRef.current) {
      const rect = selectRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const dropdownMaxHeight = 200; // As defined in your styles
      const gap = 4;

      // Decide whether to open upwards
      const openUpwards =
        spaceBelow < dropdownMaxHeight && rect.top > spaceBelow;

      if (openUpwards) {
        setDropdownPosition({
          bottom: window.innerHeight - rect.top + gap,
          left: rect.left,
          width: rect.width,
          top: "auto", // Ensure top is not set
        });
      } else {
        setDropdownPosition({
          top: rect.bottom + gap,
          left: rect.left,
          width: rect.width,
          bottom: "auto", // Ensure bottom is not set
        });
      }
    }
  };

  const sizeStyles = {
    xs: { padding: "7px 12px", fontSize: "11px", minHeight: "38px" },
    sm: { padding: "8px 12px", fontSize: "12px", minHeight: "38px" },
    md: { padding: "10px 12px", fontSize: "14px", minHeight: "38px" },
    lg: { padding: "12px 16px", fontSize: "16px", minHeight: "38px" },
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        !selectRef.current?.contains(target) &&
        !optionsRef.current?.contains(target)
      ) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    };

    const handleInteraction = () => {
      if (isOpen) {
        updateDropdownPosition();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleInteraction, true);
    window.addEventListener("resize", handleInteraction);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleInteraction, true);
      window.removeEventListener("resize", handleInteraction);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && highlightedIndex >= 0 && optionsRef.current) {
      const highlightedOption = optionsRef.current.children[
        highlightedIndex
      ] as HTMLElement;
      if (highlightedOption) {
        highlightedOption.scrollIntoView({ block: "nearest" });
      }
    }
  }, [highlightedIndex, isOpen]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    switch (event.key) {
      case "Enter":
      case " ":
        event.preventDefault();
        if (isOpen && highlightedIndex >= 0) {
          onChange(options[highlightedIndex].value);
          setIsOpen(false);
        } else {
          setIsOpen((prev) => !prev);
        }
        break;
      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex((prev) =>
            prev < options.length - 1 ? prev + 1 : 0
          );
        }
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!isOpen) {
          setIsOpen(true);
        } else {
          setHighlightedIndex((prev) =>
            prev > 0 ? prev - 1 : options.length - 1
          );
        }
        break;
      case "Escape":
        setIsOpen(false);
        break;
    }
  };

  // This effect ensures the position is calculated *after* the state is set to open.
  useEffect(() => {
    if (isOpen) {
      updateDropdownPosition();
      setHighlightedIndex(options.findIndex((o) => o.value === value));
    }
  }, [isOpen]);

  const handleOptionClick = (option: SelectOption, event: React.MouseEvent) => {
    event.stopPropagation();
    onChange(option.value);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div
      ref={selectRef}
      className={className}
      style={{
        position: "relative",
        display: "inline-block",
        width: "100%",
        ...style,
      }}
    >
      <div
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={handleKeyDown}
        onClick={toggleDropdown}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor:
            style?.backgroundColor || "var(--button-secondary-bg)",
          border: "1px solid var(--button-secondary-bg)",
          borderRadius: "6px",
          cursor: disabled ? "not-allowed" : "pointer",
          color: "var(--text-color)",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.025em",
          opacity: disabled ? 0.6 : 1,
          outline: "none",
          transition: "all 0.2s ease",
          ...sizeStyles[size],
        }}
        onFocus={(e) => {
          if (!disabled) {
            e.currentTarget.style.borderColor = "var(--brand-color)";
            e.currentTarget.style.boxShadow =
              "0 0 0 2px rgba(var(--brand-color-rgb), 0.1)";
          }
        }}
        onBlur={(e) => {
          if (!disabled) {
            e.currentTarget.style.borderColor = "var(--button-secondary-bg)";
            e.currentTarget.style.boxShadow = "none";
          }
        }}
      >
        <span
          style={{
            flex: 1,
            textAlign: "left",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            textTransform: "capitalize",
          }}
        >
          {selectedOption?.color && (
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: selectedOption.color,
              }}
            />
          )}
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          size={16}
          style={{
            marginLeft: "8px",
            transition: "transform 0.2s ease",
            transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          }}
        />
      </div>

      {isOpen &&
        dropdownPosition &&
        createPortal(
          <div
            ref={optionsRef}
            role="listbox"
            // CHANGE 3: Update style to use dynamic top/bottom
            style={{
              position: "fixed",
              ...dropdownPosition,
              zIndex: 999999,
              backgroundColor: "var(--card-background)",
              border: "1px solid var(--border-color)",
              borderRadius: "8px",
              boxShadow:
                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
              maxHeight: "200px",
              overflowY: "auto",
            }}
          >
            {options.map((option, index) => (
              <div
                key={option.value}
                role="option"
                aria-selected={option.value === value}
                onClick={(e) => handleOptionClick(option, e)}
                onMouseEnter={() => setHighlightedIndex(index)}
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                  color: "var(--text-color)",
                  fontSize: "12px",
                  fontWeight: 600,
                  textTransform: "capitalize",
                  letterSpacing: "0.025em",
                  backgroundColor:
                    highlightedIndex === index
                      ? "var(--hover-background)"
                      : "transparent",
                  transition: "background-color 0.15s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                {option.color && (
                  <div
                    style={{
                      width: "8px",
                      height: "8px",
                      borderRadius: "50%",
                      backgroundColor: option.color,
                    }}
                  />
                )}
                {option.label}
              </div>
            ))}
          </div>,
          document.body
        )}
    </div>
  );
};

export default Select;
