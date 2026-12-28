"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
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
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#f8fbff] pt-[76px]"
    >
      {/* Full-bleed background of the latest event */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[76px]">
        <Image
          src={latestEvent.image}
          alt={latestEvent.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-[66%_10%] md:object-[center_12%]"
        />
        {/* Mobile luminous veil so foreground text stays effortlessly readable */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,251,255,0.88) 0%, rgba(248,251,255,0.92) 55%, rgba(248,251,255,0.78) 100%)",
          }}
        />
        {/* Desktop luminous veil: crisp left reading zone, breathing poster on the right */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(95deg, rgba(248,251,255,0.97) 0%, rgba(248,251,255,0.93) 44%, rgba(248,251,255,0.52) 72%, rgba(248,251,255,0.22) 100%)",
          }}
        />
      </div>

      {/* Editorial headline block */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="max-w-xl">
          <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(3.1rem,6.6vw,5.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#0759ad]">
            {latestEvent.heading}
          </h1>

          <div
            aria-hidden="true"
            className="hero-support mt-6 h-[3px] w-14 rounded-full bg-[#0b7be6]"
          />

          <p className="hero-support mt-6 max-w-[36ch] font-[family-name:var(--font-display)] text-[clamp(1.15rem,2vw,1.55rem)] font-bold leading-[1.35] tracking-[-0.015em] text-[#1f3b5c]">
            {latestEvent.summary}
          </p>

          <div className="hero-support mt-8 flex flex-wrap items-center gap-6">
            <GiveWithHeartButton onClick={onOpenPledge} size="lg" />

            <a
              href="#projects"
              onClick={onViewEvent}
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg py-2 font-[family-name:var(--font-display)] text-[0.9375rem] font-bold tracking-[0.02em] text-[#0759ad] transition-colors duration-150 hover:text-[#0b7be6]"
            >
              <span>{latestEvent.ctaLabel}</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
