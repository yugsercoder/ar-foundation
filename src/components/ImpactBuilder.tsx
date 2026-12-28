"use client";

import { BookOpen, Car, HeartHandshake, Utensils } from "lucide-react";
import { useState } from "react";
import { triggerLogoBurst } from "./LogoBurstLayer";
import { ScrollReveal } from "./ScrollReveal";
import { SegmentedTabs } from "./SegmentedTabs";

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
  {
    symbol: string;
    min: number;
    max: number;
    step: number;
    defaultVal: number;
    usdRate: number;
  }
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
      color: "bg-[#f7b924]",
      icon: Utensils,
    },
    {
      label: "School & art kits",
      value: schoolKits,
      maxRef: 34,
      color: "bg-[#60c5ff]",
      icon: BookOpen,
    },
    {
      label: "Safe clinic or school rides",
      value: transitRides,
      maxRef: 50,
      color: "bg-[#ff746e]",
      icon: Car,
    },
    {
      label: "Family care packs",
      value: carePacks,
      maxRef: 22,
      color: "bg-white",
      icon: HeartHandshake,
    },
  ];

  return (
    <section
      id="impact"
      className="scroll-mt-28 bg-white py-12 sm:py-20"
    >
      <ScrollReveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div
          className="relative overflow-hidden rounded-[2.5rem] p-6 text-white shadow-[0_36px_80px_-28px_rgba(0,79,168,0.45)] sm:p-12"
          style={{
            background:
              "radial-gradient(circle at 88% 14%, rgba(247, 185, 36, 0.28), transparent 44%), radial-gradient(circle at 10% 90%, rgba(229, 72, 66, 0.22), transparent 46%), linear-gradient(135deg, #0068d6 0%, #073d8c 100%)",
          }}
        >
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
              See how your kindness reaches a family
            </h2>
            <p className="mt-4 max-w-[58ch] text-[1.0625rem] text-[#dbeafe]">
              Slide to preview how a placeholder gift translates into warm meals, school kits, rides, and care packs.
            </p>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* Controls side */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <SegmentedTabs
                    ariaLabel="Giving frequency"
                    roleType="radiogroup"
                    size="sm"
                    theme="dark"
                    value={frequency}
                    onChange={setFrequency}
                    options={[
                      { value: "monthly", label: "Monthly" },
                      { value: "once", label: "One-time" },
                    ]}
                  />

                  <SegmentedTabs
                    ariaLabel="Currency"
                    roleType="radiogroup"
                    size="sm"
                    theme="dark"
                    value={currency}
                    onChange={switchCurrency}
                    options={[
                      { value: "PHP", label: "PHP" },
                      { value: "USD", label: "USD" },
                    ]}
                  />
                </div>

                <div className="mt-8">
                  <label
                    htmlFor="impact-amount-slider"
                    className="block text-[0.9375rem] font-medium text-[#dbeafe]"
                  >
                    Choose an amount to preview
                  </label>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <span className="font-[family-name:var(--font-display)] text-[clamp(2.5rem,4.5vw,3.4rem)] font-extrabold tracking-[-0.03em] text-white tabular-nums">
                      {formattedAmount}
                    </span>
                    <span className="text-[0.9375rem] text-[#dbeafe]">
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
                    <div className="mt-2.5 flex justify-between text-[0.9375rem] text-[#dbeafe] tabular-nums">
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

              <div className="mt-8 border-t border-white/15 pt-6">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerLogoBurst(e);
                    onCommitPledge({ amount, currency, frequency });
                  }}
                  className="btn-primary w-full !bg-[#f7b924] !text-[#0b1b36] !shadow-[0_14px_30px_-8px_rgba(11,27,54,0.4)] hover:!bg-[#fcd34d]"
                >
                  Pledge {formattedAmount}{" "}
                  {frequency === "monthly" ? "monthly" : "today"}
                </button>
                <p className="mt-3 text-[0.9375rem] text-[#dbeafe]/90">
                  Demo pledge preview. Ready to connect GCash, PayPal, Stripe, or Xendit.
                </p>
              </div>
            </div>

            {/* Translucent frosted outcome visualizer */}
            <div className="flex flex-col justify-center gap-6 rounded-[1.75rem] bg-white/12 p-6 ring-1 ring-white/20 backdrop-blur-md sm:p-8 lg:col-span-7">
              <h3 className="font-[family-name:var(--font-display)] text-[1.0625rem] font-bold text-white">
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
                        <span className="flex items-center gap-2.5 text-[0.9375rem] font-medium text-white">
                          <Icon
                            className="h-4 w-4 text-[#fcd34d]"
                            aria-hidden="true"
                          />
                          {metric.label}
                        </span>
                        <span className="font-[family-name:var(--font-display)] text-[1.125rem] font-extrabold text-white tabular-nums">
                          {metric.value.toLocaleString()}
                        </span>
                      </div>
                      <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-white/15">
                        <div
                          className={`impact-bar-fill h-full w-full rounded-full ${metric.color}`}
                          style={{ transform: `scaleX(${widthPct / 100})` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
