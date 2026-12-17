import { describe, expect, it } from "vitest";
import { calculateLab, membershipSavings } from "./calculations";
import { createEnquiryMessage, formatWhatsAppNumber } from "./whatsapp";

describe("fitness estimates", () => {
  it("calculates adult BMI and rejects out-of-range weight", () => {
    expect(calculateLab({ mode: "bmi", weightKg: 76, heightCm: 178, age: 30, activity: 1.55, reps: 5 })?.value).toBeCloseTo(23.9866, 3);
    expect(calculateLab({ mode: "bmi", weightKg: 5, heightCm: 178, age: 30, activity: 1.55, reps: 5 })).toBeNull();
  });
  it("estimates 1RM and savings without non-finite values", () => {
    expect(calculateLab({ mode: "oneRepMax", weightKg: 100, liftKg: 60, heightCm: 178, age: 30, activity: 1.55, reps: 5 })?.value).toBeCloseTo(70, 3);
    expect(calculateLab({ mode: "membershipSavings", weightKg: 76, heightCm: 178, age: 30, activity: 1.55, reps: 5, monthlyPrice: 2000, months: 12, discountPercent: 10 })?.value).toBe(2400);
    expect(membershipSavings(2000, 12, 10)).toBe(2400);
    expect(membershipSavings(-4, 12, 10)).toBe(0);
  });
  it("uses the selected Mifflin–St Jeor constant", () => {
    const common = { weightKg: 76, heightCm: 178, age: 30, activity: 1.55, reps: 5 };
    expect(calculateLab({ ...common, mode: "calories", sex: "male" })?.value).toBeGreaterThan(calculateLab({ ...common, mode: "calories", sex: "female" })?.value ?? 0);
  });
});

describe("WhatsApp helpers", () => {
  it("normalizes international digits and rejects invalid numbers", () => {
    expect(formatWhatsAppNumber("+91 98765 43210")).toBe("919876543210");
    expect(formatWhatsAppNumber("123")).toBeNull();
  });
  it("builds a readable enquiry and leaves optional fields out", () => {
    const message = createEnquiryMessage({ type: "Membership enquiry", name: "  Riya  ", goal: "Strength & muscle gain" });
    expect(message).toContain("Name: Riya");
    expect(message).toContain("Fitness goal: Strength & muscle gain");
    expect(message).not.toContain("Preferred time:");
  });
});
