"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";

const ACCENT_LINE = {
  blue: "bg-[#0b7be6]",
  coral: "bg-[#e54842]",
  sun: "bg-[#f5b82e]",
} as const;

interface ProjectsCarouselProps {
  focusRequest?: { projectId: string; nonce: number } | null;
}

export function ProjectsCarousel({ focusRequest }: ProjectsCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const lockTimerRef = useRef<number | null>(null);
  const isProgrammaticRef = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const projects = SITE_CONTENT.projects;

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = (index + projects.length) % projects.length;
      const slide = track.children[clamped] as HTMLElement | undefined;
      if (!slide) return;

      const trackRect = track.getBoundingClientRect();
      const slideRect = slide.getBoundingClientRect();
      const slideLeftInTrack =
        slideRect.left - trackRect.left + track.scrollLeft;
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetLeft = Math.min(
        maxScroll,
        Math.max(0, slideLeftInTrack - (track.clientWidth - slideRect.width) / 2)
      );

      isProgrammaticRef.current = true;
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(() => {
        isProgrammaticRef.current = false;
      }, 500);

      setActiveIndex(clamped);
      track.scrollTo({
        left: targetLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    },
    [projects.length]
  );

  // Sync active dot with native horizontal scroll/swipe
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;
    const onScroll = () => {
      if (isProgrammaticRef.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const trackRect = track.getBoundingClientRect();
        const trackCenter = trackRect.left + trackRect.width / 2;
        let closestIdx = 0;
        let closestDist = Infinity;

        Array.from(track.children).forEach((child, idx) => {
          const rect = (child as HTMLElement).getBoundingClientRect();
          const elCenter = rect.left + rect.width / 2;
          const dist = Math.abs(trackCenter - elCenter);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });

        setActiveIndex(closestIdx);
      });
    };

    const unlock = () => {
      isProgrammaticRef.current = false;
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("pointerdown", unlock, { passive: true });
    track.addEventListener("wheel", unlock, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("pointerdown", unlock);
      track.removeEventListener("wheel", unlock);
    };
  }, []);

  useEffect(() => {
    if (!focusRequest) return;
    const idx = projects.findIndex((p) => p.id === focusRequest.projectId);
    if (idx >= 0) {
      scrollToIndex(idx);
    }
  }, [focusRequest, projects, scrollToIndex]);

  return (
    <section
      id="projects"
      aria-label="AR Foundation projects"
      className="scroll-mt-32 border-t border-[#dde8f3] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f1d36]">
              Moments and projects we have built together
            </h2>
            <p className="mt-4 max-w-[58ch] text-[1.0625rem] text-[#4b5e78]">
              Swipe or use the arrows to browse gatherings, benefit concerts, and community initiatives made possible by AR Foundation supporters.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Previous project"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dde8f3] bg-white text-[#0f1d36] transition-[background-color,transform,border-color] duration-150 hover:border-[#0b7be6] hover:bg-[#eef5fc] active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Next project"
              className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dde8f3] bg-white text-[#0f1d36] transition-[background-color,transform,border-color] duration-150 hover:border-[#0b7be6] hover:bg-[#eef5fc] active:scale-95"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Native scroll-snap carousel track */}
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
        className="projects-carousel-track focus-ring relative mx-auto mt-10 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8"
      >
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <article
              key={project.id}
              onClick={() => {
                if (!isActive) scrollToIndex(index);
              }}
              className={`w-[88vw] max-w-[780px] shrink-0 snap-center overflow-hidden rounded-[2rem] border bg-[#f8fbff] transition-[border-color,box-shadow,opacity] duration-200 ${
                isActive
                  ? "border-[#bfd9f2] shadow-[0_24px_56px_-26px_rgba(15,29,54,0.18)] opacity-100"
                  : "cursor-pointer border-[#dde8f3] opacity-85 hover:opacity-100"
              }`}
            >
              {/* Full-frame showcase so posters and group photos never get cropped */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#eaf2fa]">
                <Image
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 88vw, 780px"
                  className="scale-110 object-cover opacity-25 blur-xl"
                />
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 88vw, 780px"
                  priority={index === 0}
                  className="object-contain p-2 sm:p-3"
                />
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-3 text-[0.9375rem] text-[#4b5e78]">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${ACCENT_LINE[project.accentColor]}`}
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#0f1d36]">
                    {project.date}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                </div>

                <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.2] tracking-[-0.02em] text-[#0f1d36]">
                  {project.title}
                </h3>

                <p className="mt-3 max-w-[60ch] text-[1.0625rem] text-[#4b5e78]">
                  {project.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Dot indicators */}
      <div
        role="tablist"
        aria-label="Choose a project slide"
        className="mx-auto mt-6 flex max-w-6xl items-center justify-center gap-2.5 px-5"
      >
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={project.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View ${project.title}`}
              onClick={() => scrollToIndex(index)}
              className={`focus-ring h-2.5 rounded-full transition-[width,background-color] duration-200 ${
                isActive
                  ? "w-8 bg-[#0b7be6]"
                  : "w-2.5 bg-[#cdddec] hover:bg-[#99bce0]"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
