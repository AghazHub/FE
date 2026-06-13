"use client";

import { ActionIcon } from "@mantine/core";
import { Sun, Moon } from "lucide-react";
import { useThemeStore } from "../../stores/themeStore";

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <ActionIcon
      variant="subtle"
      size="lg"
      onClick={toggleTheme}
      style={{
        borderRadius: "8px",
        transition: "all 0.2s ease",
        backgroundColor:
          theme === "dark"
            ? "rgba(255, 255, 255, 0.1)"
            : "rgba(65, 81, 255, 0.1)",
        color: theme === "dark" ? "var(--text-color)" : "var(--brand-color)",
      }}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
    >
      {theme === "light" ? (
        <Moon size={18} strokeWidth={2} color="var(--brand-color)" />
      ) : (
        <Sun size={18} strokeWidth={2} color="var(--brand-color)" />
      )}
    </ActionIcon>
  );
}
