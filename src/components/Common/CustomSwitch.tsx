import React from "react";

interface CustomSwitchProps {
  checked: boolean;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  lightMode?: boolean;
}

export const CustomSwitch: React.FC<CustomSwitchProps> = ({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  size = "md",
  lightMode = false,
}) => {
  const sizes = {
    sm: { width: 36, height: 20, toggle: 16 },
    md: { width: 44, height: 24, toggle: 20 },
    lg: { width: 52, height: 28, toggle: 24 },
  };

  const currentSize = sizes[size];
  const brandColor = lightMode ? "#000000" : "var(--brand-color)";
  const surfaceColor = lightMode ? "#ffffff" : "var(--surface-color)";
  const labelColor = lightMode ? "#000000" : "inherit";
  const descriptionColor = lightMode ? "#6B7280" : "#6B7280";

  return (
    <label
      className={`custom-switch-wrapper ${disabled ? "disabled" : ""}`}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        style={{ display: "none" }}
      />
      <div
        className="custom-switch-track"
        style={{
          width: `${currentSize.width}px`,
          height: `${currentSize.height}px`,
          minWidth: `${currentSize.width}px`,
          borderRadius: `${currentSize.height}px`,
          backgroundColor: checked ? brandColor : "#D1D5DB",
          position: "relative",
          transition: "background-color 0.2s ease",
          marginTop: label ? "2px" : "0",
        }}
      >
        <div
          className="custom-switch-toggle"
          style={{
            width: `${currentSize.toggle}px`,
            height: `${currentSize.toggle}px`,
            borderRadius: "50%",
            backgroundColor: surfaceColor,
            position: "absolute",
            top: "50%",
            left: checked
              ? `${currentSize.width - currentSize.toggle - 2}px`
              : "2px",
            transform: "translateY(-50%)",
            transition: "left 0.2s ease",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.2)",
          }}
        />
      </div>
      {(label || description) && (
        <div style={{ flex: 1 }}>
          {label && (
            <div
              style={{
                fontSize: "14px",
                fontWeight: 500,
                marginBottom: description ? "4px" : "0",
                color: labelColor,
              }}
            >
              {label}
            </div>
          )}
          {description && (
            <div style={{ fontSize: "13px", color: descriptionColor }}>
              {description}
            </div>
          )}
        </div>
      )}
    </label>
  );
};
