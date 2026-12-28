"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { GiveWithHeartButton } from "./GiveWithHeartButton";

interface LatestEventHeroProps {
  onOpenPledge: () => void;
  onViewEvent: () => void;
}

export function LatestEventHero({
  onOpenPledge,
  onViewEvent,
}: LatestEventHeroProps) {
  return (
    <section
      aria-label="Latest Event: Hero for All"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#f8fbff] pt-[76px]"
    >
      {/* Full-bleed background photography with subject framed on the right */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/projects/hero-for-all.jpg"
          alt="Hero for All event featuring Richard R. Faulkerson Jr. and AR Foundation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_center] sm:object-[68%_center]"
        />
        {/* Soft luminous left-side clearing so headline & copy stay crisp */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(248,251,255,0.92) 0%, rgba(248,251,255,0.82) 52%, rgba(248,251,255,0.42) 100%)",
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(248,251,255,0.98) 0%, rgba(248,251,255,0.94) 36%, rgba(248,251,255,0.72) 52%, rgba(248,251,255,0.12) 70%, rgba(248,251,255,0) 100%)",
          }}
        />
      </div>

      {/* Left-aligned editorial headline block matching the reference */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="max-w-xl">
          <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(3.1rem,6.8vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#0759ad]">
            Hero for All
          </h1>

          <div
            aria-hidden="true"
            className="hero-support mt-6 h-[3px] w-14 rounded-full bg-[#0b7be6]"
          />

          <p className="hero-support mt-6 max-w-[38ch] font-[family-name:var(--font-display)] text-[clamp(1.2rem,2.1vw,1.6rem)] font-bold leading-[1.35] tracking-[-0.015em] text-[#1f3b5c]">
            Honoring the stories of everyday Filipinos through our latest community celebration with AR Foundation and Casino Plus.
          </p>

          <div className="hero-support mt-8 flex flex-wrap items-center gap-6">
            <GiveWithHeartButton onClick={onOpenPledge} size="lg" />

            <a
              href="#projects"
              onClick={onViewEvent}
              className="focus-ring inline-flex items-center gap-1.5 rounded-lg py-2 font-[family-name:var(--font-display)] text-[0.9375rem] font-bold tracking-[0.02em] text-[#0759ad] transition-colors duration-150 hover:text-[#0b7be6]"
            >
              <span>See event highlights</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
