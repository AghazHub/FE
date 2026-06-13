"use client";

import { useEffect } from "react";
import {
  MantineProvider,
  createTheme,
  MantineColorScheme,
} from "@mantine/core";
import { useThemeStore } from "../../stores/themeStore";

// Zinc palette — light mode brand (black primary)
const blackAndWhite = [
  "#fafafa", // 0 - Zinc-50
  "#f4f4f5", // 1 - Zinc-100
  "#e4e4e7", // 2 - Zinc-200
  "#d4d4d8", // 3 - Zinc-300
  "#a1a1aa", // 4 - Zinc-400
  "#18181b", // 5 - Zinc-900 (primary)
  "#18181b", // 6
  "#18181b", // 7
  "#09090b", // 8 - Zinc-950
  "#09090b", // 9
];

// Zinc palette — dark mode brand (white primary)
const whiteAndBlack = [
  "#09090b", // 0 - Zinc-950
  "#18181b", // 1 - Zinc-900
  "#27272a", // 2 - Zinc-800
  "#3f3f46", // 3 - Zinc-700
  "#52525b", // 4 - Zinc-600
  "#fafafa", // 5 - Zinc-50 (primary)
  "#fafafa", // 6
  "#ffffff", // 7
  "#ffffff", // 8
  "#ffffff", // 9
];

// Shared component defaults
const components = {
  Button: {
    defaultProps: {
      radius: 12,
    },
  },
  Tooltip: {
    defaultProps: {
      withArrow: true,
      offset: 8,
    },
    styles: {
      tooltip: {
        backgroundColor: "var(--card-background)",
        color: "var(--text-color)",
        border: "1px solid var(--border-color)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.18)",
      },
      arrow: {
        backgroundColor: "var(--card-background)",
        borderColor: "var(--border-color)",
      },
    },
  },
  ActionIcon: {
    defaultProps: {
      radius: 12,
    },
  },
  TextInput: {
    defaultProps: {
      radius: 10,
    },
  },
  Select: {
    defaultProps: {
      radius: 10,
    },
  },
  NumberInput: {
    defaultProps: {
      radius: 10,
    },
  },
  Textarea: {
    defaultProps: {
      radius: 10,
    },
  },
  Badge: {
    defaultProps: {
      radius: 24,
    },
  },
  Paper: {
    defaultProps: {
      radius: "lg",
    },
  },
  Modal: {
    defaultProps: {
      radius: "lg",
    },
  },
};

const lightTheme = createTheme({
  primaryColor: "brand",
  colors: {
    brand: blackAndWhite as any,
  },
  fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif",
  white: "#ffffff",
  black: "#18181b",
  other: {
    bodyBg: "#ffffff",
  },
  components,
});

const darkTheme = createTheme({
  primaryColor: "brand",
  colors: {
    brand: whiteAndBlack as any,
  },
  fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif",
  white: "#ffffff",
  black: "#ffffff",
  other: {
    bodyBg: "#09090b",
  },
  components,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useThemeStore();
  const currentTheme = theme === "dark" ? darkTheme : lightTheme;

  useEffect(() => {
    const bgColor = theme === "dark" ? "#09090b" : "#ffffff";
    document.body.style.backgroundColor = bgColor;

    document.documentElement.setAttribute("data-mantine-color-scheme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <MantineProvider theme={currentTheme} forceColorScheme={theme as any}>
      {children}
    </MantineProvider>
  );
}
