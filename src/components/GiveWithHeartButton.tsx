"use client";

import { Heart } from "lucide-react";
import { SITE_CONTENT } from "@/data/siteContent";
import { triggerLogoBurst } from "./LogoBurstLayer";

interface GiveWithHeartButtonProps {
  onClick: () => void;
  variant?: "blue" | "sun";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "!py-2.5 !px-5",
  md: "",
  lg: "!px-8 !py-3.5 !text-[1rem]",
} as const;

const VARIANT_CLASSES = {
  blue: "",
  sun: "!bg-[#f5b82e] !text-[#0f1d36] hover:!bg-[#fcd34d] !shadow-[0_8px_24px_-8px_rgba(245,184,46,0.45)]",
} as const;

export function GiveWithHeartButton({
  onClick,
  variant = "blue",
  size = "md",
  className = "",
}: GiveWithHeartButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        triggerLogoBurst(e);
        onClick();
      }}
      className={`btn-primary give-heart-btn relative whitespace-nowrap ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {/* Floating AR Foundation emblem badge that peeks up on desktop hover */}
      <span
        aria-hidden="true"
        className="give-heart-peek pointer-events-none absolute -right-2.5 -top-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-white p-0.5 shadow-[0_8px_20px_-4px_rgba(15,29,54,0.28)] ring-2 ring-[#f5b82e]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ar-foundation-logo.jpg"
          alt=""
          width={26}
          height={26}
          className="h-full w-full rounded-full object-contain"
        />
      </span>

      {/* Fixed-size icon slot: Heart at rest, AR Foundation logo on hover (zero layout shift) */}
      <span
        aria-hidden="true"
        className="relative inline-flex h-6 w-6 shrink-0 items-center justify-center"
      >
        <Heart className="give-heart-icon h-4 w-4 fill-current" />
        <span className="give-heart-logo absolute inset-0 flex items-center justify-center rounded-full bg-white p-0.5 ring-1 ring-[#f5b82e]/80">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ar-foundation-logo.jpg"
            alt=""
            width={20}
            height={20}
            className="h-full w-full rounded-full object-contain"
          />
        </span>
      </span>

      <span>{SITE_CONTENT.primaryCta}</span>
    </button>
  );
}
