import { describe, it, expect } from "vitest";
import {
  formatEnum,
  formatDealType,
  formatPaymentMethod,
  formatPaymentTrigger,
  formatPaymentTerms,
  formatPlatform,
} from "./formatEnum";

describe("formatEnum", () => {
  it("returns dash for null/undefined", () => {
    expect(formatEnum(null)).toBe("-");
    expect(formatEnum(undefined)).toBe("-");
    expect(formatEnum("")).toBe("-");
  });

  it("uses custom labels when provided", () => {
    expect(formatEnum("FOO", { FOO: "Custom Foo" })).toBe("Custom Foo");
  });

  it("title-cases unknown values", () => {
    expect(formatEnum("SOME_UNKNOWN_VALUE")).toBe("Some Unknown Value");
  });

  it("normalizes spaces to underscores before lookup", () => {
    expect(formatEnum("some value", { SOME_VALUE: "Found" })).toBe("Found");
  });
});

describe("formatDealType", () => {
  it("maps known deal types", () => {
    expect(formatDealType("GET_PAID_FOR_POST")).toBe("Paid Post");
    expect(formatDealType("GET_PAID_FOR_UGC")).toBe("Paid UGC");
    expect(formatDealType("GET_PAID_ON_SALES")).toBe("Affiliate");
    expect(formatDealType("GET_A_GIFT")).toBe("Gifting");
  });

  it("title-cases unknown deal types", () => {
    expect(formatDealType("CUSTOM_TYPE")).toBe("Custom Type");
  });
});

describe("formatPaymentMethod", () => {
  it("maps known methods", () => {
    expect(formatPaymentMethod("AUTOMATIC_ON_COMPLETION")).toBe("Auto on Completion");
    expect(formatPaymentMethod("MANUALLY_PROCESS_PAYOUTS")).toBe("Manual Payouts");
  });
});

describe("formatPaymentTrigger", () => {
  it("maps known triggers", () => {
    expect(formatPaymentTrigger("DELIVERABLE")).toBe("Per Deliverable");
    expect(formatPaymentTrigger("CONTRACT_FULFILLMENT")).toBe("Contract Fulfillment");
  });
});

describe("formatPaymentTerms", () => {
  it("maps known terms", () => {
    expect(formatPaymentTerms("NET_15")).toBe("Net 15");
    expect(formatPaymentTerms("NET_30")).toBe("Net 30");
    expect(formatPaymentTerms("DUE_ON_COMPLETION")).toBe("Due on Completion");
  });
});

describe("formatPlatform", () => {
  it("maps known platforms", () => {
    expect(formatPlatform("INSTAGRAM")).toBe("Instagram");
    expect(formatPlatform("TIKTOK")).toBe("TikTok");
    expect(formatPlatform("YOUTUBE")).toBe("YouTube");
  });
});
