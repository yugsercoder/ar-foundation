"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";

const ACCENT_LINE = {
  blue: "bg-[#0068d6]",
  coral: "bg-[#e54842]",
  sun: "bg-[#f7b924]",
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
      const clamped = Math.min(projects.length - 1, Math.max(0, index));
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
      className="relative scroll-mt-28 overflow-clip bg-[#eef5fc] py-24 sm:py-32"
    >
      <SectionHeartBackdrop tone="blue" position="bottom-left" />

      <div className="relative z-10">
      <ScrollReveal>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1b36]">
              Moments and projects we have built together
            </h2>
            <p className="mt-4 max-w-[58ch] text-[1.0625rem] text-[#455974]">
              Swipe or use the arrows to browse gatherings, benefit concerts, and community initiatives made possible by AR Foundation supporters.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => scrollToIndex(activeIndex - 1)}
              aria-label="Previous project"
              className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0b1b36] shadow-sm ring-1 ring-[#d8e5f3] transition-[background-color,transform,color,opacity] duration-150 hover:bg-[#0068d6] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#0b1b36] disabled:active:scale-100"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={activeIndex === projects.length - 1}
              onClick={() => scrollToIndex(activeIndex + 1)}
              aria-label="Next project"
              className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0b1b36] shadow-sm ring-1 ring-[#d8e5f3] transition-[background-color,transform,color,opacity] duration-150 hover:bg-[#0068d6] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#0b1b36] disabled:active:scale-100"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Native scroll-snap carousel track with Apple-style depth scale */}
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
        className="projects-carousel-track focus-ring relative mx-auto mt-12 flex max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 pt-2 sm:px-8"
      >
        {projects.map((project, index) => {
          const isActive = index === activeIndex;
          return (
            <article
              key={project.id}
              onClick={() => {
                if (!isActive) scrollToIndex(index);
              }}
              className={`w-[88vw] max-w-[800px] shrink-0 snap-center overflow-hidden rounded-[2.25rem] bg-white transition-[transform,box-shadow,opacity] duration-300 ${
                isActive
                  ? "scale-100 opacity-100 shadow-[0_32px_68px_-26px_rgba(11,27,54,0.22)] ring-1 ring-[#cfe0f2]"
                  : "cursor-pointer scale-[0.96] opacity-75 shadow-[0_14px_34px_-22px_rgba(11,27,54,0.12)] ring-1 ring-[#d8e5f3] hover:opacity-95"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#dfecf8]">
                <Image
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 88vw, 800px"
                  className="scale-110 object-cover opacity-30 blur-xl"
                />
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 88vw, 800px"
                  priority={index === 0}
                  className="object-contain p-2.5 sm:p-4"
                />
              </div>

              <div className="p-6 sm:p-9">
                <div className="flex flex-wrap items-center gap-3 text-[0.9375rem] text-[#455974]">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${ACCENT_LINE[project.accentColor]}`}
                    aria-hidden="true"
                  />
                  <span className="font-bold text-[#0b1b36]">
                    {project.date}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                </div>

                <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0b1b36]">
                  {project.title}
                </h3>

                <p className="mt-3 max-w-[60ch] text-[1.0625rem] text-[#455974]">
                  {project.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Synced progress dots */}
      <div
        role="tablist"
        aria-label="Choose a project slide"
        className="mx-auto mt-4 flex max-w-6xl items-center justify-center gap-2.5 px-5"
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
                  ? "w-9 bg-[#0068d6]"
                  : "w-2.5 bg-[#bfd4ea] hover:bg-[#8cb6e0]"
              }`}
            />
          );
        })}
      </div>
      </ScrollReveal>
      </div>
    </section>
  );
}
