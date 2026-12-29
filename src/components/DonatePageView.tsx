"use client";

import {
  BookOpen,
  Building2,
  Car,
  Check,
  Copy,
  HeartHandshake,
  Info,
  QrCode,
  ShieldCheck,
  Users,
  Utensils,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { SITE_CONTENT, type DonationChannel } from "@/data/siteContent";
import {
  CURRENCY_CONFIG,
  IMPACT_BASIS,
  calculateImpact,
  formatPledgeAmount,
  type Currency,
  type PledgeSelection,
} from "@/lib/impact";
import { triggerLogoBurst } from "./LogoBurstLayer";
import { InteractiveButton } from "./InteractiveButton";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";
import { SegmentedTabs } from "./SegmentedTabs";

interface DonatePageViewProps {
  selection: PledgeSelection;
  onChangeSelection: (next: PledgeSelection) => void;
}

/**
 * Clean placeholder QR graphic featuring the AR Foundation emblem in the center.
 * Replace this SVG with your official GCash / Bank QR image (e.g. /images/qr-gcash.png) when ready.
 */
function PlaceholderQrGraphic({ accent }: { accent: "blue" | "sun" }) {
  const dark = "#0b1b36";
  const highlight = accent === "blue" ? "#0068d6" : "#d97706";

  const cells = [
    [9, 2], [10, 2], [12, 2], [14, 2],
    [9, 4], [11, 4], [13, 4], [14, 4],
    [9, 6], [10, 6], [13, 6],
    [2, 9], [4, 9], [6, 9], [16, 9], [18, 9], [20, 9],
    [3, 11], [5, 11], [17, 11], [19, 11], [21, 11],
    [2, 13], [4, 13], [6, 13], [16, 13], [20, 13],
    [9, 16], [11, 16], [13, 16], [15, 16], [18, 16], [20, 16],
    [10, 18], [12, 18], [14, 18], [17, 18], [19, 18], [21, 18],
    [9, 20], [11, 20], [14, 20], [16, 20], [18, 20], [21, 20],
    [10, 21], [13, 21], [15, 21], [19, 21],
  ];

  return (
    <div className="relative mx-auto flex h-52 w-52 items-center justify-center rounded-3xl bg-white p-3.5 shadow-[0_14px_36px_-14px_rgba(11,27,54,0.2)] ring-2 ring-[#f7b924]/55 sm:h-56 sm:w-56">
      {/* Cute AR Foundation floating corner emblem */}
      <span
        aria-hidden="true"
        className="qr-corner-emblem pointer-events-none absolute -right-3.5 -top-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#fff9eb] p-1.5 shadow-md ring-2 ring-[#f7b924]/60"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ar-foundation-mark.png"
          alt=""
          width={28}
          height={28}
          className="h-full w-full object-contain"
        />
      </span>

      <svg
        viewBox="0 0 24 24"
        className="h-full w-full"
        role="img"
        aria-label="Placeholder donation QR code"
      >
        <rect x="1" y="1" width="6" height="6" rx="1.2" fill="none" stroke={dark} strokeWidth="1.2" />
        <rect x="2.6" y="2.6" width="2.8" height="2.8" rx="0.5" fill={highlight} />
        <rect x="17" y="1" width="6" height="6" rx="1.2" fill="none" stroke={dark} strokeWidth="1.2" />
        <rect x="18.6" y="2.6" width="2.8" height="2.8" rx="0.5" fill={highlight} />
        <rect x="1" y="17" width="6" height="6" rx="1.2" fill="none" stroke={dark} strokeWidth="1.2" />
        <rect x="2.6" y="18.6" width="2.8" height="2.8" rx="0.5" fill={highlight} />

        {cells.map(([cx, cy], idx) => (
          <rect
            key={idx}
            x={cx}
            y={cy}
            width="1.35"
            height="1.35"
            rx="0.35"
            fill={dark}
          />
        ))}
      </svg>

      {/* Center AR Foundation mark badge */}
      <div className="pointer-events-none absolute flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-1.5 shadow-sm ring-1 ring-[#d8e5f3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ar-foundation-mark.png"
          alt=""
          width={36}
          height={36}
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}

export function DonatePageView({
  selection,
  onChangeSelection,
}: DonatePageViewProps) {
  const [channelId, setChannelId] = useState<DonationChannel["id"]>("gcash");
  const [qrRevealed, setQrRevealed] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const { amount, currency, frequency } = selection;
  const cfg = CURRENCY_CONFIG[currency];
  const impact = calculateImpact(amount, currency);
  const formattedAmount = formatPledgeAmount(amount, currency);

  const activeChannel =
    SITE_CONTENT.donationChannels.find((c) => c.id === channelId) ??
    SITE_CONTENT.donationChannels[0];

  const switchCurrency = (nextCurrency: Currency) => {
    onChangeSelection({
      ...selection,
      currency: nextCurrency,
      amount: CURRENCY_CONFIG[nextCurrency].defaultVal,
    });
  };

  const handleRevealQr = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerLogoBurst(e);
    setQrRevealed(true);
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      toast.success(`${label} copied to clipboard.`);
      window.setTimeout(() => {
        setCopiedField((cur) => (cur === label ? null : cur));
      }, 1800);
    } catch {
      toast.error("Could not copy automatically. Please highlight and copy the text.");
    }
  };

  const metrics = [
    {
      label: "Warm meals shared",
      value: impact.warmMeals,
      maxRef: 112,
      color: "bg-[#f7b924]",
      icon: Utensils,
    },
    {
      label: "School & art kits",
      value: impact.schoolKits,
      maxRef: 30,
      color: "bg-[#60c5ff]",
      icon: BookOpen,
    },
    {
      label: "Safe clinic or school rides",
      value: impact.transitRides,
      maxRef: 45,
      color: "bg-[#ff746e]",
      icon: Car,
    },
    {
      label: "Family care packs",
      value: impact.carePacks,
      maxRef: 20,
      color: "bg-white",
      icon: HeartHandshake,
    },
  ];

  return (
    <div>
      {/* Donate page header */}
      <section
        className="hero-scroll-stage relative overflow-clip bg-[#fff9eb] pb-10 pt-[116px] sm:pb-12 sm:pt-[128px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(247, 185, 36, 0.28), transparent 46%), radial-gradient(circle at 86% 80%, rgba(0, 104, 214, 0.12), transparent 46%)",
        }}
      >
        <SectionHeartBackdrop tone="sun" position="top-right" />

        <div className="hero-scroll-copy relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(2.4rem,5vw,3.9rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0b1b36]">
              Give with care
            </h1>
            <div
              aria-hidden="true"
              className="hero-support mt-4 flex items-center gap-2"
            >
              <span className="h-1.5 w-14 rounded-full bg-[#0068d6]" />
              <span className="h-1.5 w-6 rounded-full bg-[#f7b924]" />
              <span className="h-1.5 w-3 rounded-full bg-[#e54842]" />
            </div>
            <p className="hero-support mt-4 max-w-[56ch] text-[1.0625rem] leading-[1.6] text-[#455974]">
              Explore a rough estimate of how many children and families your generosity can reach, then scan our official QR code right beside it to donate directly.
            </p>
          </div>
        </div>
      </section>

      {/* Side-by-side Rough Estimate (Left) + QR Scan Donation Card (Right) */}
      <section className="relative overflow-clip bg-white py-10 sm:py-16">
        <SectionHeartBackdrop tone="blue" position="bottom-left" withTwin />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-7 lg:grid-cols-12">
            {/* LEFT: Cobalt Rough Estimate Builder */}
            <div
              className="scroll-driven-section relative overflow-hidden rounded-[2.25rem] p-6 text-white shadow-[0_32px_72px_-28px_rgba(0,79,168,0.42)] sm:p-9 lg:col-span-7"
              style={{
                background:
                  "radial-gradient(circle at 88% 14%, rgba(247, 185, 36, 0.28), transparent 44%), radial-gradient(circle at 10% 90%, rgba(229, 72, 66, 0.22), transparent 46%), linear-gradient(135deg, #0068d6 0%, #073d8c 100%)",
              }}
            >
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(1.5rem,2.4vw,2rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white">
                Rough estimate of how many people you can help
              </h2>
              <p className="mt-2.5 max-w-[54ch] text-[0.9375rem] text-[#dbeafe]">
                Slide any amount below to preview estimated community reach before scanning the QR code.
              </p>

              {/* Frequency & Currency toggles */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <SegmentedTabs
                  ariaLabel="Giving frequency"
                  roleType="radiogroup"
                  size="sm"
                  theme="dark"
                  value={frequency}
                  onChange={(nextFreq) =>
                    onChangeSelection({ ...selection, frequency: nextFreq })
                  }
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

              {/* Amount readout + Slider */}
              <div className="mt-7">
                <label
                  htmlFor="donate-estimate-slider"
                  className="block text-[0.9375rem] font-medium text-[#dbeafe]"
                >
                  Slide an amount to preview reach
                </label>
                <div className="mt-1.5 flex items-baseline gap-2.5">
                  <span className="font-[family-name:var(--font-display)] text-[clamp(2.4rem,4vw,3.2rem)] font-extrabold tracking-[-0.03em] text-white tabular-nums">
                    {formattedAmount}
                  </span>
                  <span className="text-[0.9375rem] text-[#dbeafe]">
                    {frequency === "monthly" ? "per month" : "single gift"}
                  </span>
                </div>

                <div className="mt-5">
                  <input
                    id="donate-estimate-slider"
                    type="range"
                    min={cfg.min}
                    max={cfg.max}
                    step={cfg.step}
                    value={amount}
                    onChange={(e) =>
                      onChangeSelection({
                        ...selection,
                        amount: Number(e.target.value),
                      })
                    }
                    className="impact-slider"
                  />
                  <div className="mt-2 flex justify-between text-[0.9375rem] text-[#dbeafe] tabular-nums">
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

              {/* Frosted Outcome Visualizer */}
              <div className="mt-7 space-y-5 rounded-[1.5rem] bg-white/12 p-5 ring-1 ring-white/20 backdrop-blur-md sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white/12 px-4 py-3.5 ring-1 ring-white/15">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#f7b924] text-[#0b1b36]">
                      <Users className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-[0.875rem] text-[#dbeafe]">
                        Estimated people helped
                      </p>
                      <p className="font-[family-name:var(--font-display)] text-[1.6rem] font-extrabold leading-tight text-white tabular-nums">
                        ~{impact.peopleHelped.toLocaleString()}{" "}
                        {impact.peopleHelped === 1 ? "person" : "people"}
                      </p>
                    </div>
                  </div>
                  <p className="max-w-[22ch] text-[0.875rem] text-[#dbeafe]">
                    Based on ₱{IMPACT_BASIS.phpPerPersonReached} of combined everyday care per person.
                  </p>
                </div>

                <div className="space-y-4">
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
                          <span className="font-[family-name:var(--font-display)] text-[1.0625rem] font-extrabold text-white tabular-nums">
                            {metric.value.toLocaleString()}
                          </span>
                        </div>
                        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                          <div
                            className={`impact-bar-fill h-full w-full rounded-full ${metric.color}`}
                            style={{ transform: `scaleX(${widthPct / 100})` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-[#0b1b36]/35 px-3.5 py-2.5 text-[0.875rem] text-[#dbeafe]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#fcd34d]" aria-hidden="true" />
                  <p>
                    Estimate basis: ₱{IMPACT_BASIS.phpPerWarmMeal}/meal, ₱{IMPACT_BASIS.phpPerSchoolKit}/kit, ₱{IMPACT_BASIS.phpPerTransitRide}/ride, ₱{IMPACT_BASIS.phpPerCarePack}/care pack, ₱{IMPACT_BASIS.phpPerPersonReached}/person.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT: QR-Scan-Only Donation Card (sticky beside the slider on desktop) */}
            <div
              id="qr-donation-card"
              className="scroll-mt-28 rounded-[2.25rem] bg-[#f4f9ff] p-6 shadow-[0_24px_56px_-24px_rgba(11,27,54,0.16)] ring-1 ring-[#d8e5f3] sm:p-8 lg:sticky lg:top-28 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-[family-name:var(--font-display)] text-[1.45rem] font-extrabold leading-tight tracking-[-0.025em] text-[#0b1b36]">
                  Scan to donate
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[0.875rem] font-bold text-[#0068d6]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  QR Scan Only
                </span>
              </div>

              <p className="mt-2 text-[0.9375rem] text-[#455974]">
                Donations are accepted directly via official QR scan. Always confirm the account name below before sending.
              </p>

              {!qrRevealed ? (
                <div className="mt-6 flex flex-col items-center rounded-3xl bg-white px-5 py-10 text-center ring-1 ring-[#d8e5f3]">
                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-[#fff9eb] p-2.5 ring-2 ring-[#f7b924]/45">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/ar-foundation-mark.png"
                      alt="AR Foundation emblem"
                      width={60}
                      height={60}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-[1.25rem] font-extrabold text-[#0b1b36]">
                    Ready to share{" "}
                    <span className="text-[#0068d6] tabular-nums">
                      {formattedAmount}
                    </span>
                    ?
                  </h3>
                  <p className="mt-2 max-w-[32ch] text-[0.9375rem] text-[#455974]">
                    Tap below to reveal our official QR code, bank name, and account details.
                  </p>
                  <InteractiveButton
                    variant="primary"
                    onClick={handleRevealQr}
                    className="mt-6 w-full"
                  >
                    <QrCode className="h-4 w-4" aria-hidden="true" />
                    <span>Show Donation QR Code</span>
                  </InteractiveButton>
                </div>
              ) : (
                <div className="mt-5">
                  <div className="flex justify-center">
                    <SegmentedTabs
                      ariaLabel="Choose QR donation channel"
                      roleType="tablist"
                      size="sm"
                      value={channelId}
                      onChange={setChannelId}
                      options={SITE_CONTENT.donationChannels.map((ch) => ({
                        value: ch.id,
                        label: ch.label,
                      }))}
                    />
                  </div>

                  <div key={activeChannel.id} className="qr-reveal-card mt-6">
                    <PlaceholderQrGraphic accent={activeChannel.accentColor} />
                    <p className="mt-2.5 text-center text-[0.875rem] text-[#455974]">
                      Placeholder QR code (swap with your official QR image)
                    </p>

                    <div className="mt-5 space-y-3">
                      <div className="rounded-2xl bg-white p-3.5 ring-1 ring-[#d8e5f3]">
                        <p className="text-[0.8125rem] font-medium text-[#455974]">
                          Bank / E-Wallet
                        </p>
                        <p className="mt-0.5 flex items-center gap-2 font-[family-name:var(--font-display)] text-[1rem] font-extrabold text-[#0b1b36]">
                          <Building2 className="h-4 w-4 shrink-0 text-[#0068d6]" aria-hidden="true" />
                          {activeChannel.bankName}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-2xl bg-white p-3.5 ring-1 ring-[#d8e5f3]">
                        <div className="min-w-0">
                          <p className="text-[0.8125rem] font-medium text-[#455974]">
                            Account Name
                          </p>
                          <p className="mt-0.5 truncate font-[family-name:var(--font-display)] text-[0.9375rem] font-extrabold text-[#0b1b36]">
                            {activeChannel.accountName}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy("Account name", activeChannel.accountName)
                          }
                          className="focus-ring inline-flex w-[86px] shrink-0 items-center justify-center gap-1 rounded-full bg-[#f4f9ff] px-3 py-1.5 text-[0.875rem] font-bold text-[#0068d6] ring-1 ring-[#d8e5f3] transition-colors duration-150 hover:bg-[#e6f1fe] active:scale-[0.97]"
                        >
                          {copiedField === "Account name" ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-2xl bg-white p-3.5 ring-1 ring-[#d8e5f3]">
                        <div className="min-w-0">
                          <p className="text-[0.8125rem] font-medium text-[#455974]">
                            Account Number
                          </p>
                          <p className="mt-0.5 font-[family-name:var(--font-display)] text-[0.9375rem] font-extrabold text-[#0b1b36] tabular-nums">
                            {activeChannel.accountNumber}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy("Account number", activeChannel.accountNumber)
                          }
                          className="focus-ring inline-flex w-[86px] shrink-0 items-center justify-center gap-1 rounded-full bg-[#f4f9ff] px-3 py-1.5 text-[0.875rem] font-bold text-[#0068d6] ring-1 ring-[#d8e5f3] transition-colors duration-150 hover:bg-[#e6f1fe] active:scale-[0.97]"
                        >
                          {copiedField === "Account number" ? (
                            <>
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <p className="mt-4 text-[0.875rem] leading-relaxed text-[#455974]">
                      {activeChannel.instructions}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
