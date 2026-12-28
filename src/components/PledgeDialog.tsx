"use client";

import { BookOpen, Car, Heart, HeartHandshake, Utensils, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import {
  CURRENCY_CONFIG,
  calculateImpact,
  formatPledgeAmount,
  type Currency,
  type PledgeSelection,
} from "@/lib/impact";
import { triggerLogoBurst } from "./LogoBurstLayer";
import { SegmentedTabs } from "./SegmentedTabs";

interface PledgeDialogProps {
  open: boolean;
  selection: PledgeSelection;
  onChangeSelection: (next: PledgeSelection) => void;
  onClose: () => void;
}

export function PledgeDialog({
  open,
  selection,
  onChangeSelection,
  onClose,
}: PledgeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const sliderId = useId();
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Light-dismiss fallback for browsers without native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const { amount, currency, frequency } = selection;
  const cfg = CURRENCY_CONFIG[currency];
  const formatted = formatPledgeAmount(amount, currency);
  const impact = calculateImpact(amount, currency);

  const switchCurrency = (nextCurrency: Currency) => {
    onChangeSelection({
      ...selection,
      currency: nextCurrency,
      amount: CURRENCY_CONFIG[nextCurrency].defaultVal,
    });
  };

  const handleConfirm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success(
      `Thank you${donorName.trim() ? `, ${donorName.trim()}` : ""}! Your ${formatted} ${
        frequency === "monthly" ? "monthly " : ""
      }pledge preview is recorded.`
    );
    setDonorName("");
    setDonorEmail("");
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = "";
        }
        onClose();
      }}
      className="ar-dialog"
    >
      <div className="p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h1
            id={titleId}
            className="font-[family-name:var(--font-display)] text-[1.45rem] font-extrabold leading-tight tracking-[-0.025em] text-[#0b1b36]"
          >
            Give with care to AR Foundation
          </h1>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close dialog"
            className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#455974] transition-colors duration-150 hover:bg-[#eef5fc] hover:text-[#0b1b36] active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Interactive amount builder matching ImpactBuilder */}
        <div className="mt-5 rounded-2xl bg-[#f4f9ff] p-4 ring-1 ring-[#d8e5f3] sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <SegmentedTabs
              ariaLabel="Modal giving frequency"
              roleType="radiogroup"
              size="sm"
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
              ariaLabel="Modal currency"
              roleType="radiogroup"
              size="sm"
              value={currency}
              onChange={switchCurrency}
              options={[
                { value: "PHP", label: "PHP" },
                { value: "USD", label: "USD" },
              ]}
            />
          </div>

          <div className="mt-5">
            <label
              htmlFor={sliderId}
              className="flex items-baseline justify-between gap-2"
            >
              <span className="font-[family-name:var(--font-display)] text-[2rem] font-extrabold leading-none tracking-[-0.03em] text-[#0b1b36] tabular-nums">
                {formatted}
              </span>
              <span className="text-[0.9375rem] font-medium text-[#455974]">
                {frequency === "monthly" ? "per month" : "single gift"}
              </span>
            </label>

            <input
              id={sliderId}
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
              className="dialog-slider mt-4"
            />
            <div className="mt-1.5 flex justify-between text-[0.875rem] text-[#455974] tabular-nums">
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

          {/* Compact live impact summary */}
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#d8e5f3] pt-3.5 text-[0.875rem] text-[#0b1b36]">
            <span className="flex items-center gap-1.5">
              <Utensils className="h-3.5 w-3.5 shrink-0 text-[#b45309]" aria-hidden="true" />
              <strong className="tabular-nums">{impact.warmMeals}</strong> warm meals
            </span>
            <span className="flex items-center gap-1.5">
              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#0068d6]" aria-hidden="true" />
              <strong className="tabular-nums">{impact.schoolKits}</strong> school kits
            </span>
            <span className="flex items-center gap-1.5">
              <Car className="h-3.5 w-3.5 shrink-0 text-[#e54842]" aria-hidden="true" />
              <strong className="tabular-nums">{impact.transitRides}</strong> safe rides
            </span>
            <span className="flex items-center gap-1.5">
              <HeartHandshake className="h-3.5 w-3.5 shrink-0 text-[#004fa8]" aria-hidden="true" />
              <strong className="tabular-nums">{impact.carePacks}</strong> care packs
            </span>
          </div>
        </div>

        <form onSubmit={handleConfirm} className="mt-5 space-y-3.5">
          <div>
            <label
              htmlFor="pledge-name"
              className="block text-[0.9375rem] font-semibold text-[#0b1b36]"
            >
              Full name
            </label>
            <input
              id="pledge-name"
              type="text"
              autoFocus
              required
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Juan Dela Cruz"
              className="focus-ring mt-1.5 w-full rounded-xl border border-[#d8e5f3] bg-[#f8fbff] px-4 py-2.5 text-[#0b1b36]"
            />
          </div>

          <div>
            <label
              htmlFor="pledge-email"
              className="block text-[0.9375rem] font-semibold text-[#0b1b36]"
            >
              Email address
            </label>
            <input
              id="pledge-email"
              type="email"
              required
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              placeholder="you@example.com"
              className="focus-ring mt-1.5 w-full rounded-xl border border-[#d8e5f3] bg-[#f8fbff] px-4 py-2.5 text-[#0b1b36]"
            />
          </div>

          <div className="pt-1.5">
            <button
              type="submit"
              onClick={(e) => {
                if (donorName.trim() && donorEmail.trim()) {
                  triggerLogoBurst(e);
                }
              }}
              className="btn-primary w-full"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              Confirm {formatted} {frequency === "monthly" ? "monthly " : ""}pledge
            </button>
            <p className="mt-2.5 text-center text-[0.875rem] text-[#455974]">
              Placeholder preview ready to connect GCash, PayPal, Stripe, or Xendit.
            </p>
          </div>
        </form>
      </div>
    </dialog>
  );
}
