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
  sun: "!bg-[#f7b924] !text-[#0b1b36] hover:!bg-[#fcd34d] !shadow-[0_10px_26px_-8px_rgba(247,185,36,0.48)]",
} as const;

const HOVER_BUBBLES = [
  { left: "16%", size: 22, delay: "0s", drift: "-10px", tilt: "-10deg", duration: "1.65s" },
  { left: "36%", size: 28, delay: "0.34s", drift: "8px", tilt: "8deg", duration: "1.85s" },
  { left: "58%", size: 20, delay: "0.68s", drift: "-6px", tilt: "-6deg", duration: "1.55s" },
  { left: "76%", size: 26, delay: "1.02s", drift: "12px", tilt: "10deg", duration: "1.8s" },
  { left: "88%", size: 18, delay: "1.36s", drift: "6px", tilt: "-8deg", duration: "1.6s" },
] as const;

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
      {/* Continuous stream of floating transparent AR Foundation logo bubbles while hovered */}
      <span
        aria-hidden="true"
        className="give-heart-bubbles pointer-events-none absolute inset-x-0 -top-2 h-0 overflow-visible"
      >
        {HOVER_BUBBLES.map((bubble, idx) => (
          <span
            key={idx}
            className="give-heart-bubble absolute top-0"
            style={
              {
                left: bubble.left,
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                animationDelay: bubble.delay,
                animationDuration: bubble.duration,
                "--bubble-drift": bubble.drift,
                "--bubble-tilt": bubble.tilt,
              } as React.CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/ar-foundation-mark.png"
              alt=""
              width={bubble.size}
              height={bubble.size}
              className="h-full w-full object-contain drop-shadow-[0_4px_10px_rgba(11,27,54,0.22)]"
            />
          </span>
        ))}
      </span>

      {/* Fixed-size icon slot: Heart at rest, clean transparent AR mark on hover (zero layout shift) */}
      <span
        aria-hidden="true"
        className="relative inline-flex h-6 w-6 shrink-0 items-center justify-center"
      >
        <Heart className="give-heart-icon h-4 w-4 fill-current" />
        <span className="give-heart-logo absolute inset-0 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ar-foundation-mark.png"
            alt=""
            width={24}
            height={24}
            className="h-6 w-6 object-contain drop-shadow-[0_2px_6px_rgba(11,27,54,0.28)]"
          />
        </span>
      </span>

      <span>{SITE_CONTENT.primaryCta}</span>
    </button>
  );
}
