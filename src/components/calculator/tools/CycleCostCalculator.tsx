"use client";

import { useState } from "react";
import { cycleCost, type CycleCostResult } from "@/lib/calculators/cycle-cost";
import { CalculatorError, parseLooseNumber } from "@/lib/calculators/shared";
import { formatAUD, formatKWh } from "@/lib/format";
import { analytics } from "@/lib/analytics/events";
import { NumberField, SelectField, ResultStat } from "../fields";
import { CalcFrame } from "../CalcFrame";

export interface CycleCostPreset {
  label: string;
  kWhPerCycle: number;
  cyclesPerWeek: number;
}

/**
 * Per-load running cost calculator for "running-costs" pages whose sources
 * measure energy per cycle (dishwasher, washing machine, clothes dryer).
 * Presets come from the page's sourced data; the tariff is always the user's own.
 */
export function CycleCostCalculator({
  calcId,
  presets,
}: {
  calcId: string;
  presets: CycleCostPreset[];
}) {
  const first = presets[0]!;
  const [preset, setPreset] = useState("0");
  const [kWh, setKWh] = useState(String(first.kWhPerCycle));
  const [cycles, setCycles] = useState(String(first.cyclesPerWeek));
  const [tariffCents, setTariffCents] = useState("30");
  const [result, setResult] = useState<CycleCostResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function choose(v: string) {
    setPreset(v);
    const p = presets[Number(v)];
    if (p) {
      setKWh(String(p.kWhPerCycle));
      setCycles(String(p.cyclesPerWeek));
    }
  }

  function calculate() {
    try {
      setResult(cycleCost(parseLooseNumber(kWh), parseLooseNumber(cycles), parseLooseNumber(tariffCents)));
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

  const form = (
    <div className="flex flex-col gap-4">
      {presets.length > 1 && (
        <SelectField
          label="Type"
          value={preset}
          onChange={choose}
          options={presets.map((p, i) => ({ value: String(i), label: p.label }))}
          hint="Fills in the sourced energy figure. You can still edit every value."
        />
      )}
      <NumberField label="Energy per cycle" unit="kWh" value={kWh} onChange={setKWh} min={0} hint="From the source table, or your model's energy label." />
      <NumberField label="Cycles per week" value={cycles} onChange={setCycles} min={0} max={21} />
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
      <ResultStat label="Per cycle" value={formatAUD(result.costPerCycle)} />
      <ResultStat label="Per week" value={formatAUD(result.costPerWeek)} />
      <ResultStat label="Per month (average)" value={formatAUD(result.costPerMonthEquivalent)} emphasis />
      <ResultStat label="Per year" value={formatAUD(result.costPerYear)} />
      <ResultStat label="Energy per year" value={formatKWh(result.kWhPerYear)} />
    </div>
  ) : (
    <p className="text-sm text-muted">Enter your details and press Calculate.</p>
  );

  return (
    <CalcFrame calcId={calcId} form={form} results={results} error={error} onCalculate={calculate} onReset={reset} />
  );
}
