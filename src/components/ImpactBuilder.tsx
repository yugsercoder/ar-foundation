"use client";

import { BookOpen, Car, HeartHandshake, Utensils } from "lucide-react";
import { useState } from "react";
import { triggerLogoBurst } from "./LogoBurstLayer";

export type Currency = "PHP" | "USD";
export type Frequency = "monthly" | "once";

export interface PledgeSelection {
  amount: number;
  currency: Currency;
  frequency: Frequency;
}

interface ImpactBuilderProps {
  onCommitPledge: (selection: PledgeSelection) => void;
}

const CURRENCY_CONFIG: Record<
  Currency,
  { symbol: string; min: number; max: number; step: number; defaultVal: number; usdRate: number }
> = {
  PHP: { symbol: "₱", min: 250, max: 15000, step: 250, defaultVal: 1500, usdRate: 56 },
  USD: { symbol: "$", min: 10, max: 300, step: 5, defaultVal: 30, usdRate: 1 },
};

export function ImpactBuilder({ onCommitPledge }: ImpactBuilderProps) {
  const [currency, setCurrency] = useState<Currency>("PHP");
  const [frequency, setFrequency] = useState<Frequency>("monthly");
  const [amount, setAmount] = useState<number>(CURRENCY_CONFIG.PHP.defaultVal);

  const cfg = CURRENCY_CONFIG[currency];
  const usdEquivalent = amount / cfg.usdRate;

  // Placeholder impact formulas (easy to adjust once official program costs are finalized)
  const warmMeals = Math.max(2, Math.round(usdEquivalent * 4.2));
  const schoolKits = Math.max(1, Math.round(usdEquivalent / 9));
  const transitRides = Math.max(1, Math.round(usdEquivalent / 6));
  const carePacks = Math.max(1, Math.round(usdEquivalent / 14));

  const switchCurrency = (next: Currency) => {
    setCurrency(next);
    setAmount(CURRENCY_CONFIG[next].defaultVal);
  };

  const formattedAmount = `${cfg.symbol}${amount.toLocaleString()}`;

  const metrics = [
    {
      label: "Warm meals shared",
      value: warmMeals,
      maxRef: 1100,
      color: "bg-[#f5b82e]",
      icon: Utensils,
    },
    {
      label: "School & art kits",
      value: schoolKits,
      maxRef: 34,
      color: "bg-[#0b7be6]",
      icon: BookOpen,
    },
    {
      label: "Safe clinic or school rides",
      value: transitRides,
      maxRef: 50,
      color: "bg-[#e54842]",
      icon: Car,
    },
    {
      label: "Family care packs",
      value: carePacks,
      maxRef: 22,
      color: "bg-[#0759ad]",
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      id="impact"
      className="scroll-mt-24 border-t border-[#dde8f3] bg-[#f8fbff] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f1d36]">
            See how your kindness reaches a family
          </h2>
          <p className="mt-4 max-w-[60ch] text-[1.0625rem] text-[#4b5e78]">
            Slide to explore how a placeholder gift translates into everyday meals, school kits, rides, and care packs.
          </p>
        </div>

        <div className="mt-12 grid gap-8 rounded-[2rem] border border-[#dde8f3] bg-white p-6 shadow-[0_20px_50px_-24px_rgba(15,29,54,0.12)] sm:p-10 lg:grid-cols-12">
          {/* Controls side */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* Segmented frequency control */}
                <div
                  role="radiogroup"
                  aria-label="Giving frequency"
                  className="inline-flex rounded-full bg-[#eef5fc] p-1"
                >
                  {(["monthly", "once"] as const).map((freq) => {
                    const active = frequency === freq;
                    return (
                      <button
                        key={freq}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setFrequency(freq)}
                        className={`focus-ring rounded-full px-4 py-1.5 text-[0.9375rem] font-semibold transition-[background-color,color] duration-150 ${
                          active
                            ? "bg-white text-[#0f1d36] shadow-sm"
                            : "text-[#4b5e78] hover:text-[#0f1d36]"
                        }`}
                      >
                        {freq === "monthly" ? "Monthly" : "One-time"}
                      </button>
                    );
                  })}
                </div>

                {/* Currency segmented control */}
                <div
                  role="radiogroup"
                  aria-label="Currency"
                  className="inline-flex rounded-full bg-[#eef5fc] p-1"
                >
                  {(["PHP", "USD"] as const).map((curr) => {
                    const active = currency === curr;
                    return (
                      <button
                        key={curr}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => switchCurrency(curr)}
                        className={`focus-ring rounded-full px-3.5 py-1.5 text-[0.9375rem] font-semibold transition-[background-color,color] duration-150 ${
                          active
                            ? "bg-white text-[#0f1d36] shadow-sm"
                            : "text-[#4b5e78] hover:text-[#0f1d36]"
                        }`}
                      >
                        {curr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8">
                <label
                  htmlFor="impact-amount-slider"
                  className="block text-[0.9375rem] font-medium text-[#4b5e78]"
                >
                  Choose an amount to preview
                </label>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-[family-name:var(--font-display)] text-[clamp(2.25rem,4vw,3.1rem)] font-extrabold tracking-[-0.03em] text-[#0f1d36] tabular-nums">
                    {formattedAmount}
                  </span>
                  <span className="text-[0.9375rem] text-[#4b5e78]">
                    {frequency === "monthly" ? "per month" : "single gift"}
                  </span>
                </div>

                <div className="mt-6">
                  <input
                    id="impact-amount-slider"
                    type="range"
                    min={cfg.min}
                    max={cfg.max}
                    step={cfg.step}
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="impact-slider"
                  />
                  <div className="mt-2 flex justify-between text-[0.9375rem] text-[#4b5e78] tabular-nums">
                    <span>
                      {cfg.symbol}
                      {cfg.min.toLocaleString()}
                    </span>
                    <span>
                      {cfg.symbol}
                      {cfg.max.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#eef5fc]">
              <button
                type="button"
                onClick={(e) => {
                  triggerLogoBurst(e);
                  onCommitPledge({ amount, currency, frequency });
                }}
                className="btn-primary w-full"
              >
                Pledge {formattedAmount}{" "}
                {frequency === "monthly" ? "monthly" : "today"}
              </button>
              <p className="mt-3 text-[0.9375rem] text-[#4b5e78]">
                Demo pledge preview. Connect GCash, PayPal, Stripe, or Xendit when ready.
              </p>
            </div>
          </div>

          {/* Live outcome visualizer */}
          <div className="flex flex-col justify-center gap-5 rounded-3xl bg-[#f8fbff] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-[family-name:var(--font-display)] text-[1.0625rem] font-bold text-[#0f1d36]">
              Estimated reach of {formattedAmount}
              {frequency === "monthly" ? " each month" : ""}
            </h3>

            <div className="space-y-5">
              {metrics.map((metric) => {
                const Icon = metric.icon;
                const widthPct = Math.min(
                  100,
                  Math.max(12, Math.round((metric.value / metric.maxRef) * 100))
                );
                return (
                  <div key={metric.label}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="flex items-center gap-2.5 text-[0.9375rem] font-medium text-[#0f1d36]">
                        <Icon
                          className="h-4 w-4 text-[#4b5e78]"
                          aria-hidden="true"
                        />
                        {metric.label}
                      </span>
                      <span className="font-[family-name:var(--font-display)] text-[1.0625rem] font-bold text-[#0f1d36] tabular-nums">
                        {metric.value.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#e6f0fa]">
                      <div
                        className={`h-full rounded-full ${metric.color} transition-[width] duration-200 ease-out`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
