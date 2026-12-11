"use client";

import { useState } from "react";
import {
  electricityUsage,
  type ElectricityUsageResult,
} from "@/lib/calculators/electricity-usage";
import { CalculatorError, parseLooseNumber } from "@/lib/calculators/shared";
import { formatAUD, formatKWh } from "@/lib/format";
import { analytics } from "@/lib/analytics/events";
import { NumberField, SelectField, ResultStat } from "../fields";
import { CalcFrame } from "../CalcFrame";

export interface RunningCostPreset {
  label: string;
  watts: number;
  hoursPerDay: number;
  daysPerWeek: number;
}

/**
 * Single-appliance running cost calculator used by every page of the
 * "running-costs" programmatic family. Same tested formula as the electricity
 * usage calculator (src/lib/calculators/electricity-usage.ts). Presets come from
 * the page's sourced data; the tariff is always the user's own (the example
 * value is editable and labelled as an example, never presented as a price).
 */
export function RunningCostCalculator({
  calcId,
  appliance,
  presets,
}: {
  calcId: string;
  appliance: string;
  presets: RunningCostPreset[];
}) {
  const first = presets[0]!;
  const [preset, setPreset] = useState("0");
  const [watts, setWatts] = useState(String(first.watts));
  const [hours, setHours] = useState(String(first.hoursPerDay));
  const [days, setDays] = useState(String(first.daysPerWeek));
  const [tariffCents, setTariffCents] = useState("30");
  const [result, setResult] = useState<ElectricityUsageResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function choose(v: string) {
    setPreset(v);
    const p = presets[Number(v)];
    if (p) {
      setWatts(String(p.watts));
      setHours(String(p.hoursPerDay));
      setDays(String(p.daysPerWeek));
    }
  }

  function calculate() {
    try {
      const res = electricityUsage(
        [
          {
            label: appliance,
            watts: parseLooseNumber(watts),
            quantity: 1,
            hoursPerDay: parseLooseNumber(hours),
            daysPerWeek: parseLooseNumber(days),
          },
        ],
        parseLooseNumber(tariffCents),
      );
      setResult(res);
      setError(null);
      analytics.calculatorCompleted(calcId);
    } catch (e) {
      setError(e instanceof CalculatorError ? e.message : "Please check your inputs.");
      setResult(null);
    }
  }

  function reset() {
    choose("0");
    setTariffCents("30");
    setResult(null);
    setError(null);
    analytics.calculatorReset(calcId);
  }

  const perHour = result && Number(hours) > 0 ? result.totalCostPerDay / Number(hours) : null;

  const form = (
    <div className="flex flex-col gap-4">
      {presets.length > 1 && (
        <SelectField
          label="Type"
          value={preset}
          onChange={choose}
          options={presets.map((p, i) => ({ value: String(i), label: p.label }))}
          hint="Fills in the sourced power figure. You can still edit every value."
        />
      )}
      <NumberField label="Power draw" unit="W" value={watts} onChange={setWatts} min={0} hint="From the source table, or the rating plate on your appliance." />
      <NumberField label="Hours per day" value={hours} onChange={setHours} min={0} max={24} />
      <NumberField label="Days per week" value={days} onChange={setDays} min={0} max={7} />
      <NumberField
        label="Your electricity rate"
        unit="c/kWh"
        value={tariffCents}
        onChange={setTariffCents}
        min={0}
        hint="Example value only — use the rate on your latest bill."
      />
    </div>
  );

  const results = result ? (
    <div className="grid gap-3 sm:grid-cols-2">
      {perHour !== null && <ResultStat label="Per hour" value={formatAUD(perHour)} />}
      <ResultStat label="Per day" value={formatAUD(result.totalCostPerDay)} />
      <ResultStat label="Per month (average)" value={formatAUD(result.totalCostPerMonthEquivalent)} emphasis />
      <ResultStat label="Per year" value={formatAUD(result.totalCostPerYear)} />
      <ResultStat label="Energy per year" value={formatKWh(result.totalKWhPerYear)} />
    </div>
  ) : (
    <p className="text-sm text-muted">Enter your details and press Calculate.</p>
  );

  return (
    <CalcFrame
      calcId={calcId}
      form={form}
      results={results}
      error={error}
      onCalculate={calculate}
      onReset={reset}
    />
  );
}
