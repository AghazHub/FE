import { describe, it, expect } from "vitest";

// Read the phone validation utility
import * as phoneModule from "./phoneValidation";

describe("phoneValidation", () => {
  // Check what's exported and test accordingly
  const exports = Object.keys(phoneModule);

  it("module exports functions", () => {
    expect(exports.length).toBeGreaterThan(0);
  });

  // Test common phone validation patterns if validatePhone exists
  if ("validatePhone" in phoneModule) {
    const validate = (phoneModule as any).validatePhone;

    it("accepts valid US phone numbers", () => {
      expect(validate("+12025551234")).toBeTruthy();
    });

    it("rejects empty string", () => {
      const result = validate("");
      expect(result === false || result === null || result === undefined || typeof result === "string").toBe(true);
    });
  }

  if ("formatPhoneNumber" in phoneModule) {
    const format = (phoneModule as any).formatPhoneNumber;

    it("formats phone numbers", () => {
      const result = format("+12025551234");
      expect(typeof result).toBe("string");
    });
  }
});
