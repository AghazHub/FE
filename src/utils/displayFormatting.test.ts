import { describe, it, expect } from "vitest";
import {
  formatDisplayDate,
  formatUsdCurrency,
  formatUsdWholeCurrency,
  formatUsdAbbreviated,
} from "./displayFormatting";

describe("formatDisplayDate", () => {
  it("formats a Date object", () => {
    const result = formatDisplayDate(new Date("2026-03-15"));
    expect(result).toContain("Mar");
    expect(result).toContain("2026");
  });

  it("formats an ISO string", () => {
    const result = formatDisplayDate("2026-06-01T00:00:00Z");
    expect(result).toContain("2026");
  });

  it("returns fallback for null", () => {
    expect(formatDisplayDate(null)).toBe("N/A");
  });

  it("returns fallback for undefined", () => {
    expect(formatDisplayDate(undefined)).toBe("N/A");
  });

  it("returns custom fallback", () => {
    expect(formatDisplayDate(null, undefined, "-")).toBe("-");
  });

  it("returns fallback for invalid date string", () => {
    expect(formatDisplayDate("not-a-date")).toBe("N/A");
  });
});

describe("formatUsdCurrency", () => {
  it("formats a number", () => {
    expect(formatUsdCurrency(1234.56)).toBe("$1,234.56");
  });

  it("formats a string number", () => {
    expect(formatUsdCurrency("50")).toBe("$50.00");
  });

  it("returns fallback for null", () => {
    expect(formatUsdCurrency(null)).toBe("$0.00");
  });

  it("formats zero", () => {
    expect(formatUsdCurrency(0)).toBe("$0.00");
  });
});

describe("formatUsdWholeCurrency", () => {
  it("formats without decimals", () => {
    expect(formatUsdWholeCurrency(1234)).toBe("$1,234");
  });

  it("rounds to whole dollars", () => {
    expect(formatUsdWholeCurrency(99.99)).toBe("$100");
  });

  it("returns fallback for null", () => {
    expect(formatUsdWholeCurrency(null)).toBe("-");
  });
});

describe("formatUsdAbbreviated", () => {
  it("abbreviates billions", () => {
    expect(formatUsdAbbreviated(1500000000)).toBe("$1.5B");
  });

  it("abbreviates millions", () => {
    expect(formatUsdAbbreviated(2500000)).toBe("$2.5M");
  });

  it("abbreviates thousands", () => {
    expect(formatUsdAbbreviated(12500)).toBe("$12.5K");
  });

  it("shows full amount under 1000", () => {
    expect(formatUsdAbbreviated(500)).toBe("$500");
  });

  it("returns fallback for zero", () => {
    expect(formatUsdAbbreviated(0)).toBe("-");
  });

  it("returns fallback for null", () => {
    expect(formatUsdAbbreviated(null)).toBe("-");
  });

  it("drops trailing .0", () => {
    expect(formatUsdAbbreviated(1000000)).toBe("$1M");
  });
});
