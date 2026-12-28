"use client";

import { useEffect, useState } from "react";

interface BurstItem {
  id: number;
  x: number;
  y: number;
  driftX: number;
}

const BURST_EVENT = "ar-foundation-logo-burst";

export function triggerLogoBurst(
  event?: React.MouseEvent<HTMLElement> | MouseEvent
) {
  if (typeof window === "undefined") return;

  let x = window.innerWidth / 2;
  let y = window.innerHeight / 2;

  if (event) {
    if (event.clientX === 0 && event.clientY === 0 && event.currentTarget instanceof HTMLElement) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top + rect.height / 2;
    } else if (event.clientX > 0 || event.clientY > 0) {
      x = event.clientX;
      y = event.clientY;
    }
  }

  window.dispatchEvent(
    new CustomEvent(BURST_EVENT, { detail: { x, y } })
  );
}

export function LogoBurstLayer() {
  const [bursts, setBursts] = useState<BurstItem[]>([]);

  useEffect(() => {
    const onBurst = (event: Event) => {
      const custom = event as CustomEvent<{ x: number; y: number }>;
      const id = Date.now() + Math.random();
      const driftX = (Math.random() - 0.5) * 18;

      setBursts((prev) => [
        ...prev.slice(-6),
        { id, x: custom.detail.x, y: custom.detail.y, driftX },
      ]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 760);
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
              "--burst-drift-x": `${burst.driftX}px`,
            } as React.CSSProperties
          }
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1 shadow-[0_10px_28px_-6px_rgba(11,123,230,0.4)] ring-2 ring-[#f5b82e]/80">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/ar-foundation-logo.jpg"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-contain"
            />
          </span>
        </span>
      ))}
    </div>
  );
}
