export type DateOnlyString = string;

const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

export function isDateOnlyString(
  value: string | null | undefined,
): value is DateOnlyString {
  if (!value) return false;
  return DATE_ONLY_PATTERN.test(value);
}

export function parseDateOnly(
  value: DateOnlyString | null | undefined,
): Date | null {
  if (!isDateOnlyString(value)) return null;

  const [, yearString, monthString, dayString] = value.match(DATE_ONLY_PATTERN)!;
  const year = Number(yearString);
  const month = Number(monthString);
  const day = Number(dayString);
  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

export function formatDateOnly(date: Date): DateOnlyString {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function toDateOnlyOrEmpty(date: Date | null | undefined): DateOnlyString | "" {
  return date ? formatDateOnly(date) : "";
}

export function todayDateOnly(baseDate: Date = new Date()): DateOnlyString {
  return formatDateOnly(baseDate);
}

export function addDaysDateOnly(
  value: DateOnlyString,
  days: number,
): DateOnlyString {
  const parsed = parseDateOnly(value);

  if (!parsed) {
    throw new Error(`Invalid date-only value: ${value}`);
  }

  const next = new Date(parsed);
  next.setDate(next.getDate() + days);

  return formatDateOnly(next);
}

export function compareDateOnly(
  first: DateOnlyString | null | undefined,
  second: DateOnlyString | null | undefined,
): number {
  const firstDate = parseDateOnly(first ?? null);
  const secondDate = parseDateOnly(second ?? null);

  if (!firstDate && !secondDate) return 0;
  if (!firstDate) return -1;
  if (!secondDate) return 1;

  return firstDate.getTime() - secondDate.getTime();
}
