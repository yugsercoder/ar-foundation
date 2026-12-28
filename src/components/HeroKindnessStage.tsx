"use client";

import Image from "next/image";
import { Sparkles } from "lucide-react";
import { useCallback, useState } from "react";
import { SITE_CONTENT, type PillarId } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";
import { triggerLogoBurst } from "./LogoBurstLayer";
import { SegmentedTabs } from "./SegmentedTabs";

interface Ripple {
  id: number;
  x: number;
  y: number;
  color: string;
}

interface HeroKindnessStageProps {
  onOpenPledge: () => void;
}

const RIPPLE_COLORS = ["#0068d6", "#e54842", "#f7b924"];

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
      const color =
        RIPPLE_COLORS[Math.floor(Math.random() * RIPPLE_COLORS.length)];

      setRipples((prev) => [...prev.slice(-8), { id, x, y, color }]);
      setWarmthCount((count) => count + 1);

      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 1350);
    },
    []
  );

  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      style={{
        background:
          "radial-gradient(circle at 12% 18%, rgba(247, 185, 36, 0.28), transparent 46%), radial-gradient(circle at 88% 82%, rgba(229, 72, 66, 0.12), transparent 48%), #fff9eb",
      }}
    >
      {/* Large subtle hand-sketched AR heart background motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 520"
        className="pointer-events-none absolute -right-24 top-8 h-[420px] w-[520px] opacity-[0.14]"
        fill="none"
      >
        <path
          d="M400 470C270 375 130 295 130 185C130 112 188 60 258 60C320 60 368 100 400 156C432 100 480 60 542 60C612 60 670 112 670 185C670 295 530 375 400 470Z"
          stroke="#f59e0b"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="34 22"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.2vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0b1b36]">
              {SITE_CONTENT.tagline}
            </h2>
            <p className="mt-4 max-w-[56ch] text-[1.0625rem] leading-[1.65] text-[#455974]">
              {SITE_CONTENT.heroSubtitle}
            </p>
          </div>
          <div className="flex lg:col-span-4 lg:justify-end">
            <GiveWithHeartButton onClick={onOpenPledge} size="lg" />
          </div>
        </div>

        {/* Interactive Kindness Ripple Stage */}
        <div
          onClick={handleCanvasTap}
          className="relative mt-12 overflow-hidden rounded-[2.25rem] bg-white p-4 shadow-[0_30px_70px_-28px_rgba(11,27,54,0.18)] ring-1 ring-[#f7b924]/30 sm:p-7"
        >
          {/* Interactive ripples on tap/click */}
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              aria-hidden="true"
              className="kindness-ripple pointer-events-none absolute z-30 h-28 w-28 rounded-full"
              style={{
                left: `${ripple.x}%`,
                top: `${ripple.y}%`,
                border: `2.5px solid ${ripple.color}`,
                backgroundColor: `${ripple.color}1c`,
              }}
            />
          ))}

          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pb-5">
            <SegmentedTabs
              ariaLabel="Preview AR Foundation care areas"
              roleType="tablist"
              value={selectedId}
              onChange={setSelectedId}
              options={SITE_CONTENT.pillars.map((pillar) => ({
                value: pillar.id,
                label: pillar.title,
              }))}
            />

            <button
              type="button"
              onClick={(e) => {
                triggerLogoBurst(e);
                setWarmthCount((c) => c + 1);
              }}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#fff3c4] px-4 py-2 text-[0.9375rem] font-semibold text-[#0b1b36] transition-[transform,background-color] duration-150 hover:bg-[#fde68a] active:scale-[0.97]"
              aria-label="Send a ripple of warmth"
            >
              <Sparkles
                className="h-4 w-4 shrink-0 text-[#b45309]"
                aria-hidden="true"
              />
              <span className="tabular-nums font-bold">
                {warmthCount.toLocaleString()}
              </span>
              <span className="font-normal text-[#455974]">
                warmth ripples{" "}
                <span className="hidden sm:inline">(tap anywhere)</span>
              </span>
            </button>
          </div>

          <div
            key={activePillar.id}
            className="stage-swap relative z-20 grid items-stretch gap-6 lg:grid-cols-12"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.5rem] bg-[#eef5fc] lg:col-span-7">
              <Image
                src={activePillar.image}
                alt={activePillar.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority={activePillar.id === "nourish"}
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 0%, rgba(11,27,54,0.45) 100%)",
                }}
              />
              <p className="pointer-events-none absolute bottom-4 left-5 right-5 font-[family-name:var(--font-display)] text-[0.9375rem] font-semibold text-white">
                {activePillar.focusLabel}
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-[1.5rem] bg-[#f8fbff] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl font-[family-name:var(--font-display)] text-[1rem] font-extrabold text-white ${
                      activePillar.letter === "A"
                        ? "bg-[#0068d6]"
                        : "bg-[#e54842]"
                    }`}
                  >
                    {activePillar.letter}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-none tracking-[-0.025em] text-[#0b1b36]">
                    {activePillar.title}
                  </h3>
                </div>

                <p className="mt-4 text-[1.0625rem] text-[#455974]">
                  {activePillar.summary}
                </p>
              </div>

              <blockquote className="mt-6 rounded-2xl bg-white p-5 shadow-[0_8px_24px_-16px_rgba(11,27,54,0.16)] ring-1 ring-[#d8e5f3]/70">
                <p className="text-[0.9375rem] font-medium italic leading-relaxed text-[#0b1b36]">
                  &ldquo;{activePillar.quote}&rdquo;
                </p>
                <footer className="mt-2.5 text-[0.9375rem] text-[#455974]">
                  {activePillar.quoteAuthor}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
