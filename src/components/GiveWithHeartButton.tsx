"use client";

import { Heart } from "lucide-react";
import { useCallback, useRef } from "react";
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
  blue: "care-btn-blue",
  sun: "care-btn-sun !bg-[#f7b924] !text-[#0b1b36] hover:!bg-[#fcd34d] !shadow-[0_10px_26px_-8px_rgba(247,185,36,0.48)]",
} as const;

export function GiveWithHeartButton({
  onClick,
  variant = "blue",
  size = "md",
  className = "",
}: GiveWithHeartButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  // 1:1 pointer-tracked warmth spotlight inside the button (desktop fine pointers only)
  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType !== "mouse") return;
      const el = btnRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      el.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
    },
    []
  );

  return (
    <button
      ref={btnRef}
      type="button"
      onPointerMove={handlePointerMove}
      onClick={(e) => {
        triggerLogoBurst(e);
        onClick();
      }}
      className={`btn-primary care-btn relative overflow-hidden whitespace-nowrap ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {/* Pointer-following sunlit warmth glow */}
      <span aria-hidden="true" className="care-btn-spotlight pointer-events-none absolute inset-0 rounded-[inherit]" />

      {/* Subtle diagonal glass sheen sweep on hover enter */}
      <span aria-hidden="true" className="care-btn-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2" />

      {/* Fixed 24x24 3D coin-flip slot: Heart front -> AR Foundation mark back */}
      <span
        aria-hidden="true"
        className="care-coin-stage relative z-10 inline-flex h-6 w-6 shrink-0 items-center justify-center"
      >
        <span className="care-coin-inner relative h-full w-full">
          <span className="care-coin-face care-coin-front absolute inset-0 flex items-center justify-center">
            <Heart className="h-4 w-4 fill-current" />
          </span>
          <span className="care-coin-face care-coin-back absolute inset-0 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/ar-foundation-mark.png"
              alt=""
              width={24}
              height={24}
              className="h-6 w-6 object-contain drop-shadow-[0_2px_6px_rgba(11,27,54,0.3)]"
            />
          </span>
        </span>
      </span>

      <span className="relative z-10">{SITE_CONTENT.primaryCta}</span>
    </button>
  );
}
