import {
  addDaysDateOnly,
  compareDateOnly,
  formatDateOnly,
  parseDateOnly,
} from "@/utils/dateOnly";

describe("dateOnly", () => {
  it("round-trips DST boundary dates without shifting the calendar day", () => {
    expect(formatDateOnly(parseDateOnly("2026-03-08")!)).toBe("2026-03-08");
    expect(formatDateOnly(parseDateOnly("2026-11-01")!)).toBe("2026-11-01");
  });

  it("returns null for invalid date-only values", () => {
    expect(parseDateOnly("2026-02-30")).toBeNull();
    expect(parseDateOnly("invalid")).toBeNull();
  });

  it("adds days using local calendar math", () => {
    expect(addDaysDateOnly("2026-03-08", 15)).toBe("2026-03-23");
  });

  it("compares date-only values deterministically", () => {
    expect(compareDateOnly("2026-03-08", "2026-03-08")).toBe(0);
    expect(compareDateOnly("2026-03-08", "2026-03-09")).toBeLessThan(0);
    expect(compareDateOnly("2026-03-10", "2026-03-09")).toBeGreaterThan(0);
  });
});
