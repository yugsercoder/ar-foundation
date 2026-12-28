"use client";

import { useEffect, useState } from "react";

interface PageTransitionVeilProps {
  transitionNonce: number;
  direction: "forward" | "backward";
}

export function PageTransitionVeil({
  transitionNonce,
  direction,
}: PageTransitionVeilProps) {
  const [visibleKey, setVisibleKey] = useState<number | null>(null);

  useEffect(() => {
    if (transitionNonce === 0) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    setVisibleKey(transitionNonce);
    const timer = window.setTimeout(() => {
      setVisibleKey((cur) => (cur === transitionNonce ? null : cur));
    }, 520);

    return () => window.clearTimeout(timer);
  }, [transitionNonce]);

  if (visibleKey === null) return null;

  return (
    <div
      key={visibleKey}
      aria-hidden="true"
      className="arf-page-veil pointer-events-none fixed inset-0 z-50 flex items-center justify-center"
    >
      <div
        className={`arf-page-veil-emblem flex flex-col items-center ${
          direction === "forward"
            ? "arf-veil-dir-forward"
            : "arf-veil-dir-backward"
        }`}
      >
        <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/95 p-3.5 shadow-[0_24px_60px_-14px_rgba(0,104,214,0.34)] ring-2 ring-[#f7b924]/70 sm:h-28 sm:w-28">
          {/* Soft warm golden-blue glow behind the emblem */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-3 -z-10 rounded-full opacity-70 blur-xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(31,168,244,0.45), rgba(247,185,36,0.5), rgba(229,72,66,0.35))",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ar-foundation-mark.png"
            alt=""
            width={88}
            height={88}
            className="h-full w-full object-contain"
          />
        </span>
      </div>
    </div>
  );
}
