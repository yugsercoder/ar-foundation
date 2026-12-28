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
      className="relative overflow-hidden bg-white pt-[76px] md:flex md:min-h-[100svh] md:items-center"
    >
      {/* Mobile: full uncropped poster above the headline */}
      <div className="relative aspect-square w-full max-w-md mx-auto overflow-hidden bg-white md:hidden">
        <Image
          src="/images/projects/hero-for-all-poster.jpg"
          alt="Hero for All official poster featuring Richard R. Faulkerson Jr. and everyday Filipino heroes with AR Foundation"
          fill
          priority
          sizes="100vw"
          className="object-contain p-3"
        />
      </div>

      {/*
        Desktop right-anchored artwork:
        - Uses `object-contain object-right` on a matching white surface so the
          face and every portrait in the Hero for All collage stay 100% visible.
        - Adjust `md:w-[58%]` or `object-right` if you ever swap in a wider photo.
      */}
      <div className="pointer-events-none absolute inset-y-0 right-0 top-[76px] hidden md:block md:w-[58%] lg:w-[56%]">
        <Image
          src="/images/projects/hero-for-all-poster.jpg"
          alt="Hero for All official poster featuring Richard R. Faulkerson Jr. and everyday Filipino heroes with AR Foundation"
          fill
          priority
          sizes="58vw"
          className="object-contain object-right p-4 lg:p-6"
        />
        <div
          className="absolute inset-y-0 left-0 w-24"
          style={{
            background:
              "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>

      {/* Left-aligned editorial headline block */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 md:py-20">
        <div className="max-w-lg">
          <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(2.9rem,6.2vw,5.1rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-[#0759ad]">
            Hero for All
          </h1>

          <div
            aria-hidden="true"
            className="hero-support mt-6 h-[3px] w-14 rounded-full bg-[#0b7be6]"
          />

          <p className="hero-support mt-6 max-w-[34ch] font-[family-name:var(--font-display)] text-[clamp(1.15rem,1.95vw,1.5rem)] font-bold leading-[1.35] tracking-[-0.015em] text-[#1f3b5c]">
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
