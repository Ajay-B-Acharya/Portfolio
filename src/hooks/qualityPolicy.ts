import type { QualityLevel } from "../types/portfolio";
export function measuredQuality(current: QualityLevel, samples: readonly number[]): QualityLevel {
  if (samples.length < 5) return current;
  const average = samples.slice(-5).reduce((a, b) => a + b, 0) / 5;
  if (current === "high" && average < 48) return "medium";
  if (current === "medium" && average < 32) return "low";
  return current;
}
