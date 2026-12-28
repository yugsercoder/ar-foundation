"use client";

import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";

interface LatestEventHeroProps {
  onOpenPledge: () => void;
  onViewEvent: () => void;
}

export function LatestEventHero({
  onOpenPledge,
  onViewEvent,
}: LatestEventHeroProps) {
  const { latestEvent } = SITE_CONTENT;

  return (
    <section
      aria-label={latestEvent.heading}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#f8fbff] pt-[96px]"
    >
      {/* Full-bleed background of the latest event */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={latestEvent.image}
          alt={latestEvent.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[68%_12%] md:object-[center_12%]"
        />
        {/* Mobile luminous veil: clean readability without hiding the poster */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,251,255,0.88) 0%, rgba(248,251,255,0.92) 56%, rgba(248,251,255,0.72) 100%)",
          }}
        />
        {/* Desktop luminous veil: vibrant right side, calm gallery light on left */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(96deg, rgba(248,251,255,0.97) 0%, rgba(248,251,255,0.91) 39%, rgba(248,251,255,0.42) 66%, rgba(248,251,255,0.08) 100%)",
          }}
        />
      </div>

      {/* Subtle warm golden glow echoing the AR Foundation heart */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full opacity-40 blur-3xl"
        style={{ background: "radial-gradient(circle, #fde68a 0%, transparent 70%)" }}
      />

      {/* Editorial headline block */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(3.25rem,7.2vw,5.8rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#0b1b36]">
              {latestEvent.heading}
            </h1>

            <div
              aria-hidden="true"
              className="hero-support mt-6 flex items-center gap-2"
            >
              <span className="h-1.5 w-14 rounded-full bg-[#0068d6]" />
              <span className="h-1.5 w-6 rounded-full bg-[#f7b924]" />
              <span className="h-1.5 w-3 rounded-full bg-[#e54842]" />
            </div>

            <p className="hero-support mt-6 max-w-[38ch] font-[family-name:var(--font-display)] text-[clamp(1.15rem,2vw,1.5rem)] font-bold leading-[1.38] tracking-[-0.015em] text-[#1a3354]">
              {latestEvent.summary}
            </p>

            <div className="hero-support mt-9 flex flex-wrap items-center gap-5">
              <GiveWithHeartButton onClick={onOpenPledge} size="lg" />

              <a
                href="#projects"
                onClick={onViewEvent}
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-white/85 px-5 py-3 font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-[#0068d6] shadow-sm ring-1 ring-[#d8e5f3] backdrop-blur-sm transition-[background-color,color,transform] duration-150 hover:bg-white hover:text-[#004fa8] active:scale-[0.97]"
              >
                <span>{latestEvent.ctaLabel}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Floating Apple-material spotlight card anchored bottom-right on desktop */}
          <div className="hero-stage hidden lg:col-span-5 lg:flex lg:justify-end">
            <a
              href="#projects"
              onClick={onViewEvent}
              className="glass-chrome focus-ring group flex max-w-xs items-center gap-4 rounded-3xl border border-white/85 p-3.5 shadow-[0_24px_54px_-16px_rgba(11,27,54,0.24)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 active:scale-[0.98]"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-[#d8e5f3]">
                <Image
                  src={latestEvent.image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-display)] text-[0.9375rem] font-extrabold text-[#0b1b36]">
                  Hero for All
                </p>
                <p className="mt-0.5 text-[0.875rem] leading-snug text-[#455974]">
                  AR Foundation x Casino Plus celebration
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
