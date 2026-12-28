"use client";

import Image from "next/image";
import { Heart, Sparkles } from "lucide-react";
import { useCallback, useState } from "react";
import { SITE_CONTENT, type PillarId } from "@/data/siteContent";
import { triggerLogoBurst } from "./LogoBurstLayer";

interface Ripple {
  id: number;
  x: number;
  y: number;
  color: string;
}

interface HeroKindnessStageProps {
  onOpenPledge: () => void;
}

const RIPPLE_COLORS = ["#0b7be6", "#e54842", "#f5b82e"];

export function HeroKindnessStage({ onOpenPledge }: HeroKindnessStageProps) {
  const [selectedId, setSelectedId] = useState<PillarId>("nourish");
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [warmthCount, setWarmthCount] = useState(128);

  const activePillar =
    SITE_CONTENT.pillars.find((p) => p.id === selectedId) ??
    SITE_CONTENT.pillars[0];

  const handleCanvasTap = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const target = event.target as HTMLElement;
      if (target.closest("button, a")) return;

      const rect = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      const id = Date.now() + Math.random();
      const color = RIPPLE_COLORS[Math.floor(Math.random() * RIPPLE_COLORS.length)];

      setRipples((prev) => [...prev.slice(-7), { id, x, y, color }]);
      setWarmthCount((count) => count + 1);

      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 1400);
    },
    []
  );

  return (
    <section
      className="relative min-h-[100svh] overflow-hidden pt-[108px] pb-16 sm:pt-[124px] sm:pb-24"
      style={{
        background:
          "radial-gradient(circle at 18% 12%, rgba(252, 211, 77, 0.24), transparent 44%), radial-gradient(circle at 84% 18%, rgba(11, 123, 230, 0.14), transparent 46%), radial-gradient(circle at 52% 92%, rgba(229, 72, 66, 0.10), transparent 45%), #f8fbff",
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(2.6rem,6.4vw,5.15rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0f1d36]">
            {SITE_CONTENT.tagline}
          </h1>

          <p className="hero-support mx-auto mt-6 max-w-[54ch] text-[1.0625rem] leading-[1.65] text-[#4b5e78]">
            {SITE_CONTENT.heroSubtitle}
          </p>

          <div className="hero-support mt-8 flex justify-center">
            <button
              type="button"
              onClick={(e) => {
                triggerLogoBurst(e);
                onOpenPledge();
              }}
              className="btn-primary !px-8 !py-3.5 !text-[1rem]"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              {SITE_CONTENT.primaryCta}
            </button>
          </div>
        </div>

        {/* Interactive Kindness Ripple Stage */}
        <div
          onClick={handleCanvasTap}
          className="hero-stage relative mt-12 overflow-hidden rounded-[2rem] border border-[#dde8f3] bg-white/90 p-5 shadow-[0_24px_60px_-24px_rgba(15,29,54,0.14)] backdrop-blur-sm sm:mt-14 sm:p-8"
        >
          {/* Subtle hand-drawn golden heart watermark inspired by the AR logo */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 320"
            className="pointer-events-none absolute -right-14 -top-10 h-72 w-72 opacity-[0.14]"
            fill="none"
          >
            <path
              d="M300 285C210 218 112 162 112 96C112 52 146 22 190 22C232 22 268 48 300 88C332 48 368 22 410 22C454 22 488 52 488 96C488 162 390 218 300 285Z"
              stroke="#f5b82e"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="24 14"
            />
          </svg>

          {/* Interactive ripples on tap/click */}
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              aria-hidden="true"
              className="kindness-ripple pointer-events-none absolute z-10 h-24 w-24 rounded-full"
              style={{
                left: `${ripple.x}%`,
                top: `${ripple.y}%`,
                border: `2px solid ${ripple.color}`,
                backgroundColor: `${ripple.color}18`,
              }}
            />
          ))}

          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[#eef5fc] pb-5">
            <div
              role="tablist"
              aria-label="Preview AR Foundation care areas"
              className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#eef5fc] p-1"
            >
              {SITE_CONTENT.pillars.map((pillar) => {
                const isSelected = pillar.id === selectedId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(pillar.id)}
                    className={`focus-ring rounded-full px-4 py-2 text-[0.9375rem] font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.97] ${
                      isSelected
                        ? "bg-white text-[#0f1d36] shadow-sm"
                        : "text-[#4b5e78] hover:text-[#0f1d36]"
                    }`}
                  >
                    {pillar.title}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={(e) => {
                triggerLogoBurst(e);
                setWarmthCount((c) => c + 1);
              }}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#fffbeb] px-4 py-2 text-[0.9375rem] font-semibold text-[#0f1d36] ring-1 ring-[#f5b82e]/40 transition-[transform,background-color] duration-150 hover:bg-[#fef3c7] active:scale-[0.97]"
              aria-label="Send a ripple of warmth"
            >
              <Sparkles className="h-4 w-4 text-[#d97706]" aria-hidden="true" />
              <span className="tabular-nums">{warmthCount.toLocaleString()}</span>
              <span className="font-normal text-[#4b5e78]">
                warmth ripples sent (tap anywhere)
              </span>
            </button>
          </div>

          <div className="relative z-20 mt-6 grid items-center gap-7 lg:grid-cols-12">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#eef5fc] lg:col-span-7">
              <Image
                key={activePillar.image}
                src={activePillar.image}
                alt={activePillar.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority={activePillar.id === "nourish"}
                className="object-cover transition-opacity duration-300"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-5">
              <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f1d36]">
                {activePillar.title}
              </h2>
              <p className="mt-3 text-[1.0625rem] text-[#4b5e78]">
                {activePillar.summary}
              </p>
              <p className="mt-4 border-l-2 border-[#f5b82e] pl-4 text-[0.9375rem] italic text-[#0f1d36]">
                &ldquo;{activePillar.quote}&rdquo;
              </p>
              <p className="mt-2 pl-4 text-[0.9375rem] text-[#4b5e78]">
                {activePillar.quoteAuthor}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
