"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SITE_CONTENT, type PillarId } from "@/data/siteContent";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";

const ACCENT_MAP = {
  blue: {
    bar: "bg-[#0068d6]",
    surface: "bg-[#eef6ff]",
    panelRing: "ring-[#0068d6]/22",
    text: "text-[#0057b8]",
    indicator: "bg-[#eef6ff] ring-1 ring-[#0068d6]/28",
  },
  coral: {
    bar: "bg-[#e54842]",
    surface: "bg-[#fff3f2]",
    panelRing: "ring-[#e54842]/22",
    text: "text-[#c4332d]",
    indicator: "bg-[#fff3f2] ring-1 ring-[#e54842]/28",
  },
  sun: {
    bar: "bg-[#f7b924]",
    surface: "bg-[#fff9eb]",
    panelRing: "ring-[#f7b924]/38",
    text: "text-[#9a6700]",
    indicator: "bg-[#fff9eb] ring-1 ring-[#f7b924]/45",
  },
} as const;

export function ProgramsShowcase() {
  const [activeId, setActiveId] = useState<PillarId>("nourish");
  const [direction, setDirection] = useState<"down" | "up">("down");

  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [indicator, setIndicator] = useState({
    top: 0,
    height: 0,
    ready: false,
  });

  const activeIndex = Math.max(
    0,
    SITE_CONTENT.pillars.findIndex((item) => item.id === activeId)
  );
  const active = SITE_CONTENT.pillars[activeIndex] ?? SITE_CONTENT.pillars[0];
  const accent = ACCENT_MAP[active.accentColor];

  const handleSelect = (nextId: PillarId, nextIdx: number) => {
    if (nextId === activeId) return;
    setDirection(nextIdx > activeIndex ? "down" : "up");
    setActiveId(nextId);
  };

  const syncIndicator = () => {
    const activeBtn = tabRefs.current[activeIndex];
    if (!activeBtn) return;
    setIndicator({
      top: activeBtn.offsetTop,
      height: activeBtn.offsetHeight,
      ready: true,
    });
  };

  useLayoutEffect(() => {
    syncIndicator();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  useEffect(() => {
    const listEl = listRef.current;
    if (!listEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => syncIndicator());
    ro.observe(listEl);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return (
    <section
      id="programs"
      className="relative scroll-mt-28 overflow-clip bg-white py-24 sm:py-32"
    >
      <SectionHeartBackdrop tone="sun" position="bottom-left" />

      <ScrollReveal className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1b36]">
            Practical care built around everyday family needs
          </h2>
          <p className="mt-4 max-w-[60ch] text-[1.0625rem] text-[#455974]">
            Choose any focus area below to see how AR Foundation walks alongside children and caregivers day by day.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12">
          {/* Left tablist with gliding vertical highlight card */}
          <div
            ref={listRef}
            role="tablist"
            aria-label="AR Foundation programs"
            className="relative flex flex-col gap-3 lg:col-span-5"
          >
            {/* Gliding active background card */}
            <div
              aria-hidden="true"
              className={`program-tab-indicator pointer-events-none absolute inset-x-0 top-0 rounded-2xl shadow-[0_14px_32px_-18px_rgba(11,27,54,0.2)] ${
                accent.indicator
              } ${indicator.ready ? "opacity-100" : "opacity-0"}`}
              style={{
                height: `${indicator.height}px`,
                transform: `translateY(${indicator.top}px)`,
              }}
            />

            {SITE_CONTENT.pillars.map((pillar, idx) => {
              const isSelected = pillar.id === activeId;
              const pillarAccent = ACCENT_MAP[pillar.accentColor];
              return (
                <button
                  key={pillar.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(pillar.id, idx)}
                  className={`program-tab-btn focus-ring relative z-10 flex w-full items-start gap-4 rounded-2xl px-5 py-5 text-left transition-[background-color,transform] duration-150 active:scale-[0.985] ${
                    isSelected ? "bg-transparent" : "bg-[#f8fbff]/80"
                  }`}
                >
                  <span
                    className={`mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full transition-[transform,opacity] duration-200 ${
                      pillarAccent.bar
                    } ${isSelected ? "scale-125 opacity-100" : "scale-95 opacity-55"}`}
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

          {/* Right choreographed panel with direction-aware Lead (photo) -> Support (copy) */}
          <div
            role="tabpanel"
            aria-label={active.title}
            className={`rounded-[2.25rem] p-5 ring-1 transition-[background-color,box-shadow] duration-300 sm:p-8 lg:col-span-7 ${accent.surface} ${accent.panelRing}`}
          >
            <div key={active.id}>
              <div
                className={`relative aspect-[3/2] w-full overflow-hidden rounded-[1.5rem] bg-[#dfecf8] shadow-[0_18px_42px_-20px_rgba(11,27,54,0.2)] ${
                  direction === "down"
                    ? "program-lead-down"
                    : "program-lead-up"
                }`}
              >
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

              <div
                className={`mt-7 ${
                  direction === "down"
                    ? "program-support-down"
                    : "program-support-up"
                }`}
              >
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
