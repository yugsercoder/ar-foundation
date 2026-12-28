export type Currency = "PHP" | "USD";
export type Frequency = "monthly" | "once";

export interface PledgeSelection {
  amount: number;
  currency: Currency;
  frequency: Frequency;
}

export const CURRENCY_CONFIG: Record<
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
  PHP: {
    symbol: "₱",
    min: 250,
    max: 15000,
    step: 250,
    defaultVal: 1500,
    usdRate: 56,
  },
  USD: {
    symbol: "$",
    min: 10,
    max: 300,
    step: 5,
    defaultVal: 30,
    usdRate: 1,
  },
};

export function formatPledgeAmount(amount: number, currency: Currency) {
  const { symbol } = CURRENCY_CONFIG[currency];
  return `${symbol}${amount.toLocaleString()}`;
}

export function calculateImpact(amount: number, currency: Currency) {
  const { usdRate } = CURRENCY_CONFIG[currency];
  const usdEquivalent = amount / usdRate;

  return {
    warmMeals: Math.max(2, Math.round(usdEquivalent * 4.2)),
    schoolKits: Math.max(1, Math.round(usdEquivalent / 9)),
    transitRides: Math.max(1, Math.round(usdEquivalent / 6)),
    carePacks: Math.max(1, Math.round(usdEquivalent / 14)),
  };
}
