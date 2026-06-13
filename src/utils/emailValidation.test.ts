import { isValidEmail } from "@/utils/emailValidation";

describe("emailValidation", () => {
  it("accepts valid emails", () => {
    expect(isValidEmail("team@app.com")).toBe(true);
  });

  it("rejects invalid emails", () => {
    expect(isValidEmail("team@app")).toBe(false);
    expect(isValidEmail("bad value")).toBe(false);
    expect(isValidEmail("")).toBe(false);
  });
});
