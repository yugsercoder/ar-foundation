"use client";

import { useEffect, useState } from "react";

interface OpeningWelcomeCurtainProps {
  active: boolean;
  onComplete: () => void;
}

export function OpeningWelcomeCurtain({
  active,
  onComplete,
}: OpeningWelcomeCurtainProps) {
  const [mounted, setMounted] = useState(active);

  useEffect(() => {
    if (!active) {
      setMounted(false);
      return;
    }

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setMounted(false);
      onComplete();
      return;
    }

    setMounted(true);
    const timer = window.setTimeout(() => {
      setMounted(false);
      onComplete();
    }, 1220);

    return () => window.clearTimeout(timer);
  }, [active, onComplete]);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className="arf-opening-curtain pointer-events-none fixed inset-0 z-[55] flex items-center justify-center overflow-hidden"
    >
      {/* Warm sunlit radial backdrop echoing the AR Foundation heart */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(255, 249, 235, 0.98) 0%, rgba(244, 249, 255, 0.97) 52%, rgba(232, 242, 254, 0.96) 100%)",
        }}
      />

      <div className="arf-opening-center relative z-10 flex flex-col items-center px-6 text-center">
        {/* Emblem Halo + Mark */}
        <div className="arf-opening-emblem relative flex h-28 w-28 items-center justify-center rounded-full bg-white p-4 shadow-[0_28px_70px_-16px_rgba(0,104,214,0.32)] ring-2 ring-[#f7b924]/70 sm:h-32 sm:w-32">
          <span
            className="arf-opening-halo pointer-events-none absolute -inset-4 -z-10 rounded-full opacity-75 blur-2xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(31,168,244,0.5), rgba(247,185,36,0.55), rgba(229,72,66,0.4))",
            }}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ar-foundation-mark.png"
            alt=""
            width={96}
            height={96}
            className="h-full w-full object-contain"
          />
        </div>

        {/* Brand Wordmark */}
        <p className="arf-opening-title mt-5 font-[family-name:var(--font-display)] text-[1.65rem] font-extrabold tracking-[-0.03em] text-[#0b1b36] sm:text-[1.9rem]">
          <span className="text-[#0068d6]">AR</span> Foundation
        </p>

        {/* Tri-color AR Foundation Ribbon */}
        <div className="mt-3 flex items-center gap-2">
          <span className="arf-opening-bar arf-opening-bar-1 h-1.5 w-12 rounded-full bg-[#0068d6]" />
          <span className="arf-opening-bar arf-opening-bar-2 h-1.5 w-6 rounded-full bg-[#f7b924]" />
          <span className="arf-opening-bar arf-opening-bar-3 h-1.5 w-3 rounded-full bg-[#e54842]" />
        </div>

        <p className="arf-opening-sub mt-3 text-[0.9375rem] font-semibold text-[#455974]">
          Where every helping hand becomes a home
        </p>
      </div>
    </div>
  );
}
