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

/**
 * Placeholder per-unit cost basis (in PHP) used for the rough estimate slider.
 * Update these figures once AR Foundation's official program unit costs are finalized.
 */
export const IMPACT_BASIS = {
  phpPerPersonReached: 350, // Combined everyday care support for 1 child or family member
  phpPerWarmMeal: 135, // 1 nutritious hot meal
  phpPerSchoolKit: 500, // 1 student notebook, writing, and art kit
  phpPerTransitRide: 335, // 1 round-trip clinic or school ride subsidy
  phpPerCarePack: 785, // 1 family pantry & basic hygiene pack
} as const;

export function formatPledgeAmount(amount: number, currency: Currency) {
  const { symbol } = CURRENCY_CONFIG[currency];
  return `${symbol}${amount.toLocaleString()}`;
}

export function calculateImpact(amount: number, currency: Currency) {
  const phpEquivalent =
    currency === "PHP" ? amount : amount * CURRENCY_CONFIG.PHP.usdRate;

  return {
    peopleHelped: Math.max(
      1,
      Math.round(phpEquivalent / IMPACT_BASIS.phpPerPersonReached)
    ),
    warmMeals: Math.max(
      1,
      Math.round(phpEquivalent / IMPACT_BASIS.phpPerWarmMeal)
    ),
    schoolKits: Math.max(
      1,
      Math.round(phpEquivalent / IMPACT_BASIS.phpPerSchoolKit)
    ),
    transitRides: Math.max(
      1,
      Math.round(phpEquivalent / IMPACT_BASIS.phpPerTransitRide)
    ),
    carePacks: Math.max(
      1,
      Math.round(phpEquivalent / IMPACT_BASIS.phpPerCarePack)
    ),
  };
}
