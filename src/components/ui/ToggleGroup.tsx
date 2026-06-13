"use client";

import { useEffect, useRef, useState } from "react";
import { Box, SegmentedControl } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { useThemeStore } from "@/stores/themeStore";

export interface ToggleGroupOption {
  label: string;
  value: string;
  count?: number;
  disabled?: boolean;
}

interface ToggleGroupProps {
  options: ToggleGroupOption[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  /** Allow horizontal scroll on mobile when tabs overflow. When the
   * group can't fit its container, a soft right-edge fade appears as
   * a visual affordance and the active tab auto-scrolls into view. */
  scrollable?: boolean;
}

/**
 * The standard tab/segmented control for the creator dashboard.
 *
 * Wraps Mantine's SegmentedControl with App's sleek theme: light
 * rounded track, white sliding indicator with a soft shadow, animated
 * transitions. The `count` badge renders inside each label so it moves
 * with the active indicator.
 *
 * When `scrollable` is set, the wrapper adds native horizontal scroll,
 * a right-edge gradient fade that hides when scrolled to the end, and
 * auto-scrolls the active tab into view on mount / value change.
 *
 * DRY rule: do not invent another tab pattern. If you need tabs, use this.
 */
export function ToggleGroup({
  options,
  value,
  onChange,
  disabled = false,
  scrollable = false,
}: ToggleGroupProps) {
  const { theme } = useThemeStore();
  const isMobile = useMediaQuery("(max-width: 768px)") ?? false;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showRightFade, setShowRightFade] = useState(false);

  const trackBg = theme === "dark" ? "#27272a" : "#f4f4f5";
  const bgColor = theme === "dark" ? "#09090b" : "#ffffff";
  const activeBg = theme === "dark" ? "#3f3f46" : "#ffffff";
  const activeColor = theme === "dark" ? "#fafafa" : "#18181b";
  const inactiveColor = theme === "dark" ? "#a1a1aa" : "#71717a";
  const indicatorShadow =
    theme === "dark"
      ? "0 1px 2px rgba(0,0,0,0.3)"
      : "0 1px 2px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.08)";
  const badgeBg =
    theme === "dark" ? "rgba(255,255,255,0.1)" : "rgba(24,24,27,0.08)";

  // Mobile sizing: tight enough that 5 prose labels fit ~380px card.
  const labelPadding = isMobile ? "5px 10px" : "7px 14px";
  const labelFontSize = isMobile ? 12 : 14;

  const data = options.map((opt) => ({
    value: opt.value,
    disabled: opt.disabled,
    label: (
      <Box
        component="span"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 5,
          whiteSpace: "nowrap",
          fontSize: labelFontSize,
        }}
      >
        <span>{opt.label}</span>
        {typeof opt.count === "number" && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 16,
              height: 14,
              padding: "0 4px",
              borderRadius: 7,
              fontSize: 10,
              fontWeight: 600,
              backgroundColor: badgeBg,
              color: "inherit",
            }}
          >
            {opt.count}
          </span>
        )}
      </Box>
    ),
  }));

  // Scoped CSS for pseudo-selectors that Mantine's inline `styles` prop
  // doesn't support. Targets elements inside `app-toggle-group`
  // only so it can't leak to other SegmentedControls on the page.
  const scopedCss = `
    .app-toggle-group .mantine-SegmentedControl-control::before,
    .app-toggle-group .mantine-SegmentedControl-control::after {
      display: none !important;
    }
    .app-toggle-group .mantine-SegmentedControl-label {
      color: ${inactiveColor};
      font-weight: 500;
      transition: color 0.15s ease;
    }
    .app-toggle-group .mantine-SegmentedControl-control[data-active] .mantine-SegmentedControl-label {
      color: ${activeColor};
      font-weight: 600;
    }
    .app-toggle-group-scroll::-webkit-scrollbar {
      display: none;
    }
  `;

  const control = (
    <Box className="app-toggle-group">
      <style>{scopedCss}</style>
      <SegmentedControl
        data={data}
        value={value}
        onChange={onChange}
        disabled={disabled}
        size={isMobile ? "xs" : "sm"}
        radius={10}
        transitionDuration={180}
        transitionTimingFunction="ease"
        styles={{
          root: {
            backgroundColor: trackBg,
            padding: 3,
            border: "none",
          },
          indicator: {
            backgroundColor: activeBg,
            boxShadow: indicatorShadow,
            borderRadius: 7,
            border: "none",
          },
          control: {
            border: "none",
          },
          label: {
            padding: labelPadding,
          },
          innerLabel: {
            color: "inherit",
          },
        }}
      />
    </Box>
  );

  // Update the right-edge fade visibility based on scroll position.
  const updateFade = () => {
    const el = scrollRef.current;
    if (!el) return;
    const hasOverflow = el.scrollWidth > el.clientWidth + 1;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setShowRightFade(hasOverflow && !atEnd);
  };

  // Recompute fade on mount, on value change, on resize, and auto-scroll
  // the active tab into view when it changes (deep link / initial load).
  useEffect(() => {
    if (!scrollable) return;
    const el = scrollRef.current;
    if (!el) return;

    // Find the active control and scroll it into view.
    const active = el.querySelector<HTMLElement>(
      ".mantine-SegmentedControl-control[data-active]",
    );
    if (active) {
      const activeRect = active.getBoundingClientRect();
      const wrapRect = el.getBoundingClientRect();
      const leftOffset =
        activeRect.left - wrapRect.left + el.scrollLeft - 16;
      const target = Math.max(0, leftOffset);
      if (Math.abs(el.scrollLeft - target) > 4) {
        el.scrollTo({ left: target, behavior: "smooth" });
      }
    }
    updateFade();

    const onResize = () => updateFade();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scrollable, value]);

  if (scrollable) {
    return (
      <Box style={{ position: "relative", width: "100%" }}>
        <Box
          ref={scrollRef}
          onScroll={updateFade}
          className="app-toggle-group-scroll"
          style={{
            width: "100%",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {control}
        </Box>
        {/* Right-edge gradient fade — visual affordance that more tabs
            exist off-screen. Hidden when scrolled to the end. */}
        <Box
          aria-hidden
          style={{
            pointerEvents: "none",
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            width: 32,
            background: `linear-gradient(to right, transparent, ${bgColor})`,
            opacity: showRightFade ? 1 : 0,
            transition: "opacity 0.2s ease",
          }}
        />
      </Box>
    );
  }

  return control;
}
