export type LabMode = "bmi" | "calories" | "protein" | "hydration" | "oneRepMax" | "membershipSavings";

export function calculateLab(input: { mode: LabMode; weightKg: number; heightCm: number; age: number; activity: number; reps: number; sex?: "female" | "male"; liftKg?: number; monthlyPrice?: number; months?: number; discountPercent?: number }): { value: number; unit: string; note: string } | null {
  const { mode, weightKg: w, heightCm: h, age, activity, reps, sex = "female", liftKg = w, monthlyPrice = 0, months = 1, discountPercent = 0 } = input;
  if (![w, h, age, activity, reps, liftKg, monthlyPrice, months, discountPercent].every(Number.isFinite) || w < 20 || w > 350 || h < 100 || h > 250 || age < 18 || age > 100 || reps < 1 || reps > 12 || liftKg < 1 || liftKg > 1000 || monthlyPrice < 0 || months < 1 || discountPercent < 0 || discountPercent > 100) return null;
  switch (mode) {
    case "bmi": return { value: w / ((h / 100) ** 2), unit: "BMI", note: "Adult BMI is a screening estimate, not a diagnosis." };
    case "calories": return { value: (10 * w + 6.25 * h - 5 * age + (sex === "male" ? 5 : -161)) * activity, unit: "kcal/day", note: "Mifflin–St Jeor estimate. The equation uses binary sex constants and may not fit every person." };
    case "protein": return { value: w * 1.6, unit: "g/day", note: "A general training estimate of 1.6 g/kg. Ask a qualified professional about your needs." };
    case "hydration": return { value: w * 35, unit: "ml/day", note: "A simple 35 ml/kg estimate. Heat, activity, and health conditions can change needs." };
    case "oneRepMax": return { value: liftKg * (1 + reps / 30), unit: "kg", note: "Estimated using the Epley equation; use a qualified coach for safe load selection." };
    case "membershipSavings": return { value: membershipSavings(monthlyPrice, months, discountPercent), unit: "INR potential savings", note: "Example only. Enter prices and discount supplied by the gym; this is not a FitZone Fitness offer." };
  }
}

export function membershipSavings(monthlyPrice: number, months: number, discountPercent: number): number {
  if (![monthlyPrice, months, discountPercent].every(Number.isFinite) || monthlyPrice < 0 || months < 1 || discountPercent < 0 || discountPercent > 100) return 0;
  return Math.round(monthlyPrice * months * discountPercent / 100);
}
