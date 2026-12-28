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
      className="relative overflow-hidden bg-[#f8fbff] pt-[76px] md:flex md:min-h-[calc(100svh)] md:items-center"
    >
      {/* Mobile: clean uncropped top image so text never covers the face */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eef5fc] md:hidden">
        <Image
          src="/images/projects/hero-for-all.jpg"
          alt="Hero for All event featuring Richard R. Faulkerson Jr. and AR Foundation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[72%_15%]"
        />
      </div>

      {/*
        Desktop full-bleed background photo:
        - Adjust `object-[75%_18%]` to shift the photo:
          First % = horizontal focal point (0% left, 50% center, 100% right)
          Second % = vertical focal point (0% top, 50% middle, 100% bottom)
        - Adjust the gradient stops below to widen or narrow the left text clearing.
      */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[76px] hidden md:block">
        <Image
          src="/images/projects/hero-for-all.jpg"
          alt="Hero for All event featuring Richard R. Faulkerson Jr. and AR Foundation"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_18%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(248,251,255,0.98) 0%, rgba(248,251,255,0.94) 32%, rgba(248,251,255,0.72) 45%, rgba(248,251,255,0) 58%)",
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
