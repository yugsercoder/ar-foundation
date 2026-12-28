"use client";

import { useEffect, useState } from "react";

interface BurstItem {
  id: number;
  x: number;
  y: number;
  driftX: number;
  size: number;
  delayMs: number;
}

const BURST_EVENT = "ar-foundation-logo-burst";

export function triggerLogoBurst(
  event?: React.MouseEvent<HTMLElement> | MouseEvent
) {
  if (typeof window === "undefined") return;

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;

  if (event) {
    if (
      event.clientX === 0 &&
      event.clientY === 0 &&
      event.currentTarget instanceof HTMLElement
    ) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    } else if (event.clientX > 0 || event.clientY > 0) {
      x = event.clientX;
      y = event.clientY;
    }
  }

  window.dispatchEvent(new CustomEvent(BURST_EVENT, { detail: { x, y } }));
}

export function LogoBurstLayer() {
  const [bursts, setBursts] = useState<BurstItem[]>([]);

  useEffect(() => {
    const onBurst = (event: Event) => {
      const custom = event as CustomEvent<{ x: number; y: number }>;
      const baseId = Date.now() + Math.random();

      // Spawn a joyful trio of clean transparent AR logo bubbles on click
      const trio: BurstItem[] = [
        {
          id: baseId + 0.1,
          x: custom.detail.x,
          y: custom.detail.y,
          driftX: 0,
          size: 38,
          delayMs: 0,
        },
        {
          id: baseId + 0.2,
          x: custom.detail.x - 16,
          y: custom.detail.y + 4,
          driftX: -22,
          size: 26,
          delayMs: 70,
        },
        {
          id: baseId + 0.3,
          x: custom.detail.x + 16,
          y: custom.detail.y + 4,
          driftX: 22,
          size: 24,
          delayMs: 130,
        },
      ];

      setBursts((prev) => [...prev.slice(-12), ...trio]);

      window.setTimeout(() => {
        const ids = new Set(trio.map((t) => t.id));
        setBursts((prev) => prev.filter((item) => !ids.has(item.id)));
      }, 950);
    };

    window.addEventListener(BURST_EVENT, onBurst);
    return () => window.removeEventListener(BURST_EVENT, onBurst);
  }, []);

  if (bursts.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {bursts.map((burst) => (
        <span
          key={burst.id}
          className="logo-burst-pop absolute left-0 top-0"
          style={
            {
              left: `${burst.x}px`,
              top: `${burst.y}px`,
              width: `${burst.size}px`,
              height: `${burst.size}px`,
              animationDelay: `${burst.delayMs}ms`,
              "--burst-drift-x": `${burst.driftX}px`,
            } as React.CSSProperties
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ar-foundation-mark.png"
            alt=""
            width={burst.size}
            height={burst.size}
            className="h-full w-full object-contain drop-shadow-[0_8px_16px_rgba(11,27,54,0.26)]"
          />
        </span>
      ))}
    </div>
  );
}
