"use client";

import { Heart, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";
import type { PledgeSelection } from "./ImpactBuilder";
import { triggerLogoBurst } from "./LogoBurstLayer";

interface PledgeDialogProps {
  open: boolean;
  selection: PledgeSelection;
  onClose: () => void;
}

export function PledgeDialog({ open, selection, onClose }: PledgeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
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

  const symbol = selection.currency === "PHP" ? "₱" : "$";
  const formatted = `${symbol}${selection.amount.toLocaleString()}`;

  const handleConfirm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success(
      `Thank you${donorName.trim() ? `, ${donorName.trim()}` : ""}! Your ${formatted} ${
        selection.frequency === "monthly" ? "monthly " : ""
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
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h1
            id={titleId}
            className="font-[family-name:var(--font-display)] text-[1.5rem] font-bold leading-tight tracking-[-0.02em] text-[#0f1d36]"
          >
            Give with heart to AR Foundation
          </h1>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close dialog"
            className="focus-ring inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[#4b5e78] transition-colors duration-150 hover:bg-[#eef5fc] hover:text-[#0f1d36]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-[0.9375rem] text-[#4b5e78]">
          Selected pledge:{" "}
          <strong className="font-semibold text-[#0f1d36] tabular-nums">
            {formatted} {selection.frequency === "monthly" ? "monthly" : "one-time"}
          </strong>
          . This is a placeholder checkout preview ready to connect to GCash, PayPal, Stripe, or Xendit.
        </p>

        <form onSubmit={handleConfirm} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="pledge-name"
              className="block text-[0.9375rem] font-semibold text-[#0f1d36]"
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
              className="focus-ring mt-1.5 w-full rounded-xl border border-[#dde8f3] bg-[#f8fbff] px-4 py-3 text-[#0f1d36]"
            />
          </div>

          <div>
            <label
              htmlFor="pledge-email"
              className="block text-[0.9375rem] font-semibold text-[#0f1d36]"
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
              className="focus-ring mt-1.5 w-full rounded-xl border border-[#dde8f3] bg-[#f8fbff] px-4 py-3 text-[#0f1d36]"
            />
          </div>

          <div className="pt-2">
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
              Confirm {formatted} pledge preview
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
