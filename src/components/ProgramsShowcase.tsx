"use client";

import Image from "next/image";
import { useState } from "react";
import { SITE_CONTENT, type PillarId } from "@/data/siteContent";
import { ScrollReveal } from "./ScrollReveal";

const ACCENT_MAP = {
  blue: {
    bar: "bg-[#0068d6]",
    surface: "bg-[#eef6ff]",
    panelRing: "ring-[#0068d6]/20",
    text: "text-[#0057b8]",
    activeRow: "bg-[#eef6ff] ring-1 ring-[#0068d6]/25",
  },
  coral: {
    bar: "bg-[#e54842]",
    surface: "bg-[#fff3f2]",
    panelRing: "ring-[#e54842]/20",
    text: "text-[#c4332d]",
    activeRow: "bg-[#fff3f2] ring-1 ring-[#e54842]/25",
  },
  sun: {
    bar: "bg-[#f7b924]",
    surface: "bg-[#fff9eb]",
    panelRing: "ring-[#f7b924]/35",
    text: "text-[#9a6700]",
    activeRow: "bg-[#fff9eb] ring-1 ring-[#f7b924]/40",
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
      className="scroll-mt-28 bg-white py-24 sm:py-32"
    >
      <ScrollReveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1b36]">
            Practical care built around everyday family needs
          </h2>
          <p className="mt-4 max-w-[60ch] text-[1.0625rem] text-[#455974]">
            Choose any focus area below to see how AR Foundation walks alongside children and caregivers day by day.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="AR Foundation programs"
            className="flex flex-col gap-3 lg:col-span-5"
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
                  className={`focus-ring group flex w-full items-start gap-4 rounded-2xl px-5 py-5 text-left transition-[background-color,transform,box-shadow] duration-150 active:scale-[0.985] ${
                    isSelected
                      ? `${pillarAccent.activeRow} shadow-[0_12px_30px_-18px_rgba(11,27,54,0.18)]`
                      : "bg-[#f8fbff] hover:bg-[#eef5fc]"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full transition-transform duration-150 ${
                      pillarAccent.bar
                    } ${isSelected ? "scale-110" : "opacity-55"}`}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block font-[family-name:var(--font-display)] text-[1.0625rem] font-extrabold text-[#0b1b36]">
                      {pillar.title}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-snug text-[#455974]">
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
            className={`rounded-[2.25rem] p-5 ring-1 transition-[background-color,border-color] duration-250 sm:p-8 lg:col-span-7 ${accent.surface} ${accent.panelRing}`}
          >
            <div key={active.id} className="stage-swap">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.5rem] bg-[#dfecf8] shadow-[0_18px_42px_-20px_rgba(11,27,54,0.2)]">
                <Image
                  src={active.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="scale-110 object-cover opacity-28 blur-xl"
                />
                <Image
                  src={active.image}
                  alt={active.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-contain p-2 sm:p-3"
                />
              </div>

              <div className="mt-7">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${accent.bar}`}
                    aria-hidden="true"
                  />
                  <p className={`text-[0.9375rem] font-bold ${accent.text}`}>
                    {active.focusLabel}
                  </p>
                </div>
                <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0b1b36]">
                  {active.title}
                </h3>
                <p className="mt-3 max-w-[60ch] text-[1.0625rem] text-[#455974]">
                  {active.story}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
