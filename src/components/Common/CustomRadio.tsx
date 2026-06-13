import React from "react";

export interface CustomRadioProps {
  checked?: boolean;
  onChange?: () => void;
  label: React.ReactNode;
  value: string;
  name?: string;
  disabled?: boolean;
  lightMode?: boolean;
}

export const CustomRadio: React.FC<CustomRadioProps> = ({
  checked = false,
  onChange = () => {},
  label,
  value,
  name,
  disabled = false,
  lightMode = false,
}) => {
  const brandColor = lightMode ? "#000000" : "var(--brand-color)";
  const borderColor = lightMode ? "#dee2e6" : "var(--border-color)";
  const textColor = lightMode ? "#000000" : "var(--text-color)";

  return (
    <label
      className={`custom-radio-wrapper ${disabled ? "disabled" : ""}`}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "12px",
        cursor: disabled ? "not-allowed" : "pointer",
        padding: "8px 0",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <input
        type="radio"
        value={value}
        checked={checked}
        onChange={onChange}
        name={name}
        disabled={disabled}
        style={{ display: "none" }}
      />
      <div
        className="custom-radio-indicator"
        style={{
          width: "17px",
          height: "17px",
          minWidth: "17px",
          borderRadius: "50%",
          border: `2px solid ${checked ? brandColor : borderColor}`,
          backgroundColor: "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "all 0.2s ease",
          marginTop: "2px",
        }}
      >
        {checked && (
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: textColor,
            }}
          />
        )}
      </div>
      <div style={{ flex: 1, fontSize: "14px", color: textColor }}>{label}</div>
    </label>
  );
};

interface CustomRadioGroupProps {
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  name?: string;
  lightMode?: boolean;
  direction?: "row" | "column";
}

export const CustomRadioGroup: React.FC<CustomRadioGroupProps> = ({
  value,
  onChange,
  children,
  name,
  lightMode = false,
  direction = "column",
}) => {
  return (
    <div
      className="custom-radio-group"
      style={{ display: "flex", flexDirection: direction, gap: direction === "row" ? "16px" : "4px" }}
    >
      {React.Children.map(children, (child) => {
        if (React.isValidElement<CustomRadioProps>(child)) {
          return React.cloneElement(child, {
            checked: child.props.value === value,
            onChange: () => onChange(child.props.value),
            name: name,
            lightMode: lightMode,
          });
        }
        return child;
      })}
    </div>
  );
};
