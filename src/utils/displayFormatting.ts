import {
  isDateOnlyString,
  parseDateOnly,
} from "@/utils/dateOnly";

type DateInput = Date | string | null | undefined;
type CurrencyInput = number | string | null | undefined;

function toDate(value: DateInput): Date | null {
  if (!value) return null;
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  // Always extract the date-only portion first (handles both "YYYY-MM-DD" and
  // "YYYY-MM-DDT00:00:00.000Z" ISO strings from the API). parseDateOnly uses
  // new Date(year, month-1, day) which is local midnight — avoiding the UTC
  // shift that new Date("YYYY-MM-DD") causes in non-UTC timezones.
  const dateOnlyPart = value.substring(0, 10);
  const parsedDateOnly = isDateOnlyString(dateOnlyPart) ? parseDateOnly(dateOnlyPart) : null;
  if (parsedDateOnly) return parsedDateOnly;

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function toNumber(value: CurrencyInput): number | null {
  if (value == null || value === "") return null;

  const parsed = typeof value === "string" ? Number.parseFloat(value) : value;
  return Number.isNaN(parsed) ? null : parsed;
}

export function formatDisplayDate(
  value: DateInput,
  options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
    year: "numeric",
  },
  fallback = "N/A",
): string {
  const parsed = toDate(value);

  if (!parsed) return fallback;

  return parsed.toLocaleDateString("en-US", options);
}

export function formatUsdCurrency(
  value: CurrencyInput,
  options: Intl.NumberFormatOptions = {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  },
  fallback = "$0.00",
): string {
  const parsed = toNumber(value);

  if (parsed == null) return fallback;

  return parsed.toLocaleString("en-US", options);
}

export function formatUsdWholeCurrency(
  value: CurrencyInput,
  fallback = "-",
): string {
  const parsed = toNumber(value);

  if (parsed == null) return fallback;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(parsed);
}

export function formatUsdAbbreviated(
  value: CurrencyInput,
  fallback = "-",
): string {
  const parsed = toNumber(value);

  if (parsed == null || parsed === 0) return fallback;
  if (parsed >= 1000000000) {
    return `$${(parsed / 1000000000).toFixed(1).replace(/\.0$/, "")}B`;
  }
  if (parsed >= 1000000) {
    return `$${(parsed / 1000000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (parsed >= 1000) {
    return `$${(parsed / 1000).toFixed(1).replace(/\.0$/, "")}K`;
  }

  return `$${parsed.toLocaleString()}`;
}
