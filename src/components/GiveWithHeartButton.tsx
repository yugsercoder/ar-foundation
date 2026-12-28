"use client";

import { Heart } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import { triggerLogoBurst } from "./LogoBurstLayer";

interface GiveWithHeartButtonProps {
  onClick: () => void;
  variant?: "blue" | "sun";
  size?: "sm" | "md" | "lg";
  className?: string;
}

interface FloatingBubble {
  id: number;
  leftPct: number;
  size: number;
  durationMs: number;
  risePx: number;
  swayPx: number;
  spinDeg: number;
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

// Balanced horizontal lanes so bubbles never clump in one spot
const LANES = [14, 78, 42, 88, 26, 64];

export function GiveWithHeartButton({
  onClick,
  variant = "blue",
  size = "md",
  className = "",
}: GiveWithHeartButtonProps) {
  const [bubbles, setBubbles] = useState<FloatingBubble[]>([]);
  const intervalRef = useRef<number | null>(null);
  const laneRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  const spawnBubble = useCallback(() => {
    const lane = LANES[laneRef.current % LANES.length];
    laneRef.current += 1;

    const id = Date.now() + Math.random();
    const durationMs = 1550 + Math.round(Math.random() * 400);
    const bubble: FloatingBubble = {
      id,
      leftPct: Math.min(92, Math.max(8, lane + (Math.random() - 0.5) * 10)),
      size: 24 + Math.round(Math.random() * 10),
      durationMs,
      risePx: 64 + Math.round(Math.random() * 24),
      swayPx: Math.round((Math.random() - 0.5) * 26),
      spinDeg: Math.round((Math.random() - 0.5) * 18),
    };

    setBubbles((prev) => [...prev.slice(-10), bubble]);

    const removeTimer = window.setTimeout(() => {
      setBubbles((prev) => prev.filter((item) => item.id !== id));
      timersRef.current = timersRef.current.filter((t) => t !== removeTimer);
    }, durationMs + 60);

    timersRef.current.push(removeTimer);
  }, []);

  const stopSpawning = useCallback(() => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startSpawning = useCallback(
    (pointerType?: string) => {
      if (typeof window === "undefined") return;
      if (pointerType === "touch") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
      }

      stopSpawning();
      // Immediate first bubble on hover for zero latency
      spawnBubble();
      const quickSecond = window.setTimeout(spawnBubble, 120);
      timersRef.current.push(quickSecond);

      intervalRef.current = window.setInterval(spawnBubble, 240);
    },
    [spawnBubble, stopSpawning]
  );

  useEffect(() => {
    return () => {
      stopSpawning();
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, [stopSpawning]);

  return (
    <button
      type="button"
      onPointerEnter={(e) => startSpawning(e.pointerType)}
      onPointerLeave={stopSpawning}
      onFocus={() => startSpawning("keyboard")}
      onBlur={stopSpawning}
      onClick={(e) => {
        triggerLogoBurst(e);
        onClick();
      }}
      className={`btn-primary give-heart-btn relative whitespace-nowrap ${SIZE_CLASSES[size]} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {/* Self-completing glassy AR Foundation logo bubbles rising smoothly */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1 h-0 overflow-visible"
      >
        {bubbles.map((bubble) => (
          <span
            key={bubble.id}
            className="ar-bubble-orb absolute top-0 flex items-center justify-center rounded-full"
            style={
              {
                left: `${bubble.leftPct}%`,
                width: `${bubble.size}px`,
                height: `${bubble.size}px`,
                animationDuration: `${bubble.durationMs}ms`,
                "--bubble-rise": `-${bubble.risePx}px`,
                "--bubble-sway": `${bubble.swayPx}px`,
                "--bubble-spin": `${bubble.spinDeg}deg`,
              } as React.CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/ar-foundation-mark.png"
              alt=""
              width={bubble.size}
              height={bubble.size}
              className="h-[74%] w-[74%] object-contain"
            />
          </span>
        ))}
      </span>

      {/* Fixed-size icon slot: Heart at rest, clean transparent AR mark on hover */}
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
