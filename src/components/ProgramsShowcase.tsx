"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE_CONTENT, type PillarId } from "@/data/siteContent";

const ACCENT_MAP = {
  blue: {
    bar: "bg-[#0b7be6]",
    soft: "bg-[#eef5fc]",
    text: "text-[#0759ad]",
  },
  coral: {
    bar: "bg-[#e54842]",
    soft: "bg-[#fff3f2]",
    text: "text-[#c4332d]",
  },
  sun: {
    bar: "bg-[#f5b82e]",
    soft: "bg-[#fffbeb]",
    text: "text-[#9a6700]",
  },
} as const;

export function ProgramsShowcase() {
  const [activeId, setActiveId] = useState<PillarId>("learn");
  const active =
    SITE_CONTENT.pillars.find((item) => item.id === activeId) ??
    SITE_CONTENT.pillars[0];
  const accent = ACCENT_MAP[active.accentColor];

  return (
    <section
      id="programs"
      className="scroll-mt-24 border-t border-[#dde8f3] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f1d36]">
            Practical care built around everyday family needs
          </h2>
          <p className="mt-4 max-w-[60ch] text-[1.0625rem] text-[#4b5e78]">
            Choose any focus area below to explore how AR Foundation supports children and caregivers day by day.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="AR Foundation programs"
            className="flex flex-col divide-y divide-[#eef5fc] border-y border-[#eef5fc] lg:col-span-5"
          >
            {SITE_CONTENT.pillars.map((pillar) => {
              const isSelected = pillar.id === activeId;
              const pillarAccent = ACCENT_MAP[pillar.accentColor];
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(pillar.id)}
                  className={`focus-ring group flex w-full items-start gap-4 px-4 py-5 text-left transition-colors duration-150 ${
                    isSelected ? pillarAccent.soft : "hover:bg-[#f8fbff]"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-3 w-3 shrink-0 rounded-full transition-transform duration-150 ${
                      pillarAccent.bar
                    } ${isSelected ? "scale-125" : "opacity-55"}`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-[family-name:var(--font-display)] text-[1.0625rem] font-bold text-[#0f1d36]">
                      {pillar.title}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] text-[#4b5e78]">
                      {pillar.summary}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={active.title}
            className="rounded-3xl bg-[#f8fbff] p-5 sm:p-7 lg:col-span-7"
          >
            <div key={active.id} className="stage-swap">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-[#eef5fc]">
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6">
                <p className={`text-[0.9375rem] font-semibold ${accent.text}`}>
                  {active.focusLabel}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.2] tracking-[-0.02em] text-[#0f1d36]">
                  {active.title}
                </h3>
                <p className="mt-3 max-w-[60ch] text-[1.0625rem] text-[#4b5e78]">
                  {active.story}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
