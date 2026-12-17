import { CalculatorError, assertNonNegative, centsToAUD } from "./shared";

export interface CycleCostResult {
  costPerCycle: number;
  costPerWeek: number;
  kWhPerYear: number;
  costPerYear: number;
  costPerMonthEquivalent: number;
}

/**
 * Running cost of an appliance measured per load (dishwasher, washing machine,
 * clothes dryer). Annual = kWh per cycle × cycles per week × 52 — the same
 * 52-week year as the electricity usage calculator.
 */
export function cycleCost(kWhPerCycle: number, cyclesPerWeek: number, tariffCents: number): CycleCostResult {
  const kWh = assertNonNegative(kWhPerCycle, "energy per cycle (kWh)");
  if (kWh <= 0) throw new CalculatorError("Enter an energy use per cycle greater than 0 kWh.");
  const cycles = assertNonNegative(cyclesPerWeek, "cycles per week");
  if (cycles > 21) throw new CalculatorError("Cycles per week cannot be more than 21.");
  const tariffAUD = centsToAUD(assertNonNegative(tariffCents, "electricity tariff (c/kWh)"));

  const costPerCycle = kWh * tariffAUD;
  const kWhPerYear = kWh * cycles * 52;
  const costPerYear = kWhPerYear * tariffAUD;
  return {
    costPerCycle,
    costPerWeek: costPerCycle * cycles,
    kWhPerYear,
    costPerYear,
    costPerMonthEquivalent: costPerYear / 12,
  };
}
