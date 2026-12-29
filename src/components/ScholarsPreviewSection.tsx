"use client";

import Image from "next/image";
import {
  ArrowRight,
  Award,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import { InteractiveButton } from "./InteractiveButton";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";

interface ScholarsPreviewSectionProps {
  onMeetAllScholars: () => void;
  onSelectScholar: (scholarId: string) => void;
}

export function ScholarsPreviewSection({
  onMeetAllScholars,
  onSelectScholar,
}: ScholarsPreviewSectionProps) {
  const scholars = SITE_CONTENT.scholars;
  const trackRef = useRef<HTMLDivElement>(null);
  const lockTimerRef = useRef<number | null>(null);
  const isProgrammaticRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const syncEdgeState = useCallback((track: HTMLDivElement) => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    setCanScrollPrev(track.scrollLeft > 4);
    setCanScrollNext(track.scrollLeft < maxScroll - 4);
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.min(scholars.length - 1, Math.max(0, index));
      const slide = track.children[clamped] as HTMLElement | undefined;
      if (!slide) return;

      const trackRect = track.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const slideLeftInTrack =
        slideRect.left - trackRect.left + track.scrollLeft;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft = Math.min(maxScroll, Math.max(0, slideLeftInTrack - 20));

      isProgrammaticRef.current = true;
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(() => {
        isProgrammaticRef.current = false;
        if (trackRef.current) syncEdgeState(trackRef.current);
      }, 480);

      setActiveIndex(clamped);
      setCanScrollPrev(targetLeft > 4);
      setCanScrollNext(targetLeft < maxScroll - 4);
      track.scrollTo({
        left: targetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    },
    [scholars.length, syncEdgeState]
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    syncEdgeState(track);

    let rafId = 0;
    const onScroll = () => {
      syncEdgeState(track);
      if (isProgrammaticRef.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const trackRect = track.getBoundingClientRect();
        const anchorLeft = trackRect.left + 24;
        let closestIdx = 0;
        let closestDist = Infinity;

        Array.from(track.children).forEach((child, idx) => {
          const rect = (child as HTMLElement).getBoundingClientRect();
          const dist = Math.abs(rect.left - anchorLeft);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });

        setActiveIndex(closestIdx);
      });
    };

    const onResize = () => syncEdgeState(track);
    const unlock = () => {
      isProgrammaticRef.current = false;
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", unlock, { passive: true });
    track.addEventListener("wheel", unlock, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", unlock);
      track.removeEventListener("wheel", unlock);
      window.removeEventListener("resize", onResize);
    };
  }, [syncEdgeState]);

  return (
    <section
      id="meet-our-scholars"
      aria-label="Meet Our Scholars"
      aria-roledescription="carousel"
      className="relative overflow-clip bg-white py-24 sm:py-32"
    >
      <SectionHeartBackdrop tone="blue" position="bottom-left" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="scroll-driven-section flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0b1b36]">
              Meet Our Scholars
            </h2>
            <p className="mt-4 max-w-[56ch] text-[1.0625rem] text-[#455974]">
              Celebrating AR Foundation graduates, academic honor awardees, and licensed professionals turning hard work into bright futures.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-end">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!canScrollPrev}
                onClick={() => scrollToIndex(activeIndex - 1)}
                aria-label="Previous scholar"
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f9ff] text-[#0b1b36] ring-1 ring-[#d8e5f3] transition-[background-color,transform,color,opacity] duration-150 hover:bg-[#0068d6] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#f4f9ff] disabled:hover:text-[#0b1b36] disabled:active:scale-100"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={!canScrollNext}
                onClick={() => scrollToIndex(activeIndex + 1)}
                aria-label="Next scholar"
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f9ff] text-[#0b1b36] ring-1 ring-[#d8e5f3] transition-[background-color,transform,color,opacity] duration-150 hover:bg-[#0068d6] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#f4f9ff] disabled:hover:text-[#0b1b36] disabled:active:scale-100"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <InteractiveButton variant="primary" onClick={onMeetAllScholars}>
              <span>Meet all scholars</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </InteractiveButton>
          </div>
        </div>
      </div>

      {/* Native horizontal scroll-snap track (compact preview, never dumps all vertically) */}
      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            scrollToIndex(activeIndex + 1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            scrollToIndex(activeIndex - 1);
          }
        }}
        className="scroll-driven-section projects-carousel-track focus-ring relative z-10 mx-auto mt-12 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 pt-2 sm:px-8"
      >
        {scholars.map((scholar) => (
          <div
            key={scholar.id}
            className="w-[84vw] max-w-[360px] shrink-0 snap-start sm:w-[340px]"
          >
            <button
              type="button"
              onClick={() => onSelectScholar(scholar.id)}
              aria-label={`Read ${scholar.name}'s full scholar spotlight`}
              className="interactive-card focus-ring group flex h-full w-full cursor-pointer flex-col rounded-[2rem] bg-[#f8fbff] text-left shadow-[0_18px_46px_-24px_rgba(11,27,54,0.16)] ring-1 ring-[#d8e5f3]"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#eaf2fa]">
                <Image
                  src={scholar.image}
                  alt={scholar.imageAlt}
                  fill
                  sizes="(max-width: 640px) 84vw, 340px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-[1.1875rem] font-extrabold leading-snug text-[#0b1b36]">
                    {scholar.name}
                  </h3>
                  <p className="mt-1 flex items-start gap-1.5 text-[0.875rem] font-semibold leading-snug text-[#0057b8]">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#0068d6]"
                      aria-hidden="true"
                    />
                    <span>{scholar.degree}</span>
                  </p>
                  <p className="mt-3 line-clamp-2 text-[0.9375rem] leading-relaxed text-[#455974]">
                    {scholar.description}
                  </p>
                </div>

                <p className="mt-4 flex items-start gap-1.5 border-t border-[#d8e5f3] pt-3 text-[0.875rem] font-bold leading-snug text-[#9a6700]">
                  <Award
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]"
                    aria-hidden="true"
                  />
                  <span>{scholar.awards[0]}</span>
                </p>
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Synced progress dots */}
      <div
        role="tablist"
        aria-label="Choose a scholar preview slide"
        className="mx-auto mt-2 flex max-w-6xl items-center justify-center gap-2 px-5"
      >
        {scholars.map((scholar, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={scholar.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show ${scholar.name}`}
              onClick={() => scrollToIndex(index)}
              className={`focus-ring h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                isActive
                  ? "w-8 bg-[#0068d6]"
                  : "w-2.5 bg-[#bfd4ea] hover:bg-[#8cb6e0]"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
