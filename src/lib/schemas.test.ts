import { describe, expect, it } from "vitest";
import { loginSchema, signupSchema } from "./schemas";

describe("authentication schemas", () => {
  it("rejects an invalid login email", () => {
    const result = loginSchema.safeParse({
      email: "not-an-email",
      password: "password",
      remember: true,
    });
    expect(result.success).toBe(false);
  });

  it("requires matching signup passwords and terms acceptance", () => {
    const result = signupSchema.safeParse({
      name: "A",
      email: "user@example.com",
      password: "Password1",
      confirmPassword: "Password2",
      termsAccepted: false,
    });
    expect(result.success).toBe(false);
  });

  it("accepts valid signup details", () => {
    const result = signupSchema.safeParse({
      name: "Test User",
      email: "user@example.com",
      password: "Password1",
      confirmPassword: "Password1",
      termsAccepted: true,
    });
    expect(result.success).toBe(true);
  });
});
