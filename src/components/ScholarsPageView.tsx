"use client";

import Image from "next/image";
import {
  Award,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  School,
  X,
  ZoomIn,
} from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { SITE_CONTENT, type ScholarItem } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";

interface ScholarsPageViewProps {
  focusRequest?: { scholarId: string; nonce: number } | null;
  onGoDonate: () => void;
}

const ACCENT_STRIPE = {
  blue: "bg-[#0068d6]",
  sun: "bg-[#f7b924]",
  coral: "bg-[#e54842]",
} as const;

export function ScholarsPageView({
  focusRequest,
  onGoDonate,
}: ScholarsPageViewProps) {
  const scholars = SITE_CONTENT.scholars;
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [selectedScholar, setSelectedScholar] = useState<ScholarItem | null>(
    null
  );

  const dialogRef = useRef<HTMLDialogElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const dialogTitleId = useId();
  const sliderId = useId();

  const currentScholar = scholars[activeIndex] ?? scholars[0];
  const isFirst = activeIndex === 0;
  const isLast = activeIndex === scholars.length - 1;
  const sliderPercent =
    scholars.length > 1 ? (activeIndex / (scholars.length - 1)) * 100 : 0;

  const goToIndex = useCallback(
    (target: number) => {
      const clamped = Math.min(scholars.length - 1, Math.max(0, target));
      setActiveIndex((prev) => {
        if (clamped === prev) return prev;
        setSlideDir(clamped > prev ? "next" : "prev");
        return clamped;
      });
    },
    [scholars.length]
  );

  // Sync if user clicked a specific scholar card from the Home preview
  useEffect(() => {
    if (!focusRequest) return;
    const idx = scholars.findIndex((s) => s.id === focusRequest.scholarId);
    if (idx >= 0) {
      goToIndex(idx);
    }
  }, [focusRequest, scholars, goToIndex]);

  // Keep the active portrait centered inside the horizontal dock without scrolling the page
  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const activeThumb = dock.children[activeIndex] as HTMLElement | undefined;
    if (!activeThumb) return;

    const dockRect = dock.getBoundingClientRect();
    const thumbRect = activeThumb.getBoundingClientRect();
    const thumbLeftInDock = thumbRect.left - dockRect.left + dock.scrollLeft;
    const targetLeft = Math.max(
      0,
      Math.min(
        dock.scrollWidth - dock.clientWidth,
        thumbLeftInDock - (dock.clientWidth - thumbRect.width) / 2
      )
    );

    dock.scrollTo({
      left: targetLeft,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }, [activeIndex]);

  // Sync native <dialog> lightbox open/close state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedScholar && !dialog.open) {
      dialog.showModal();
    } else if (!selectedScholar && dialog.open) {
      dialog.close();
    }
  }, [selectedScholar]);

  // Light-dismiss fallback for browsers without native closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        goToIndex(activeIndex + 1);
      } else {
        goToIndex(activeIndex - 1);
      }
    }
  };

  const leadMotionClass =
    slideDir === "next" ? "scholar-lead-next" : "scholar-lead-prev";
  const supportMotionClass =
    slideDir === "next" ? "scholar-support-next" : "scholar-support-prev";

  return (
    <div>
      {/* Opening Hero: Meet Our Scholars */}
      <section
        className="hero-scroll-stage relative overflow-clip bg-[#0b1b36] pb-16 pt-[126px] text-white sm:pb-20 sm:pt-[144px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 82% 20%, rgba(247, 185, 36, 0.22), transparent 44%), radial-gradient(circle at 14% 84%, rgba(31, 168, 244, 0.24), transparent 46%)",
        }}
      >
        <div className="hero-scroll-copy mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(2.7rem,6vw,4.7rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
                Meet Our Scholars
              </h1>
              <div
                aria-hidden="true"
                className="hero-support mt-5 flex items-center gap-2"
              >
                <span className="h-1.5 w-14 rounded-full bg-[#1fa8f4]" />
                <span className="h-1.5 w-6 rounded-full bg-[#f7b924]" />
                <span className="h-1.5 w-3 rounded-full bg-[#e54842]" />
              </div>
              <p className="hero-support mt-5 max-w-[56ch] text-[1.0625rem] leading-[1.68] text-[#c8d8ed]">
                Behind every graduation cap, academic honor, and licensure board exam pass is a determined student lifted up by a caring community. Use the arrows, slider, or portraits below to meet each AR Foundation scholar.
              </p>
            </div>

            <div className="hero-support shrink-0">
              <GiveWithHeartButton
                onClick={onGoDonate}
                variant="sun"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight Carousel Showcase (one focused scholar at a time) */}
      <section
        aria-label="AR Foundation scholar spotlight carousel"
        aria-roledescription="carousel"
        className="relative overflow-clip bg-[#f4f9ff] py-14 sm:py-20"
      >
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (selectedScholar) return;
            if (e.key === "ArrowRight") {
              e.preventDefault();
              goToIndex(activeIndex + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goToIndex(activeIndex - 1);
            }
          }}
          className="focus-ring mx-auto max-w-6xl rounded-[2.5rem] px-5 sm:px-8"
        >
          {/* Top Navigation Bar: Counter + Clamped Prev/Next Arrows */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 font-[family-name:var(--font-display)] text-[0.9375rem] font-extrabold tabular-nums text-[#0068d6] shadow-sm ring-1 ring-[#d8e5f3]">
                {String(activeIndex + 1).padStart(2, "0")}
                <span className="mx-1.5 text-[#9fb5d1]">/</span>
                {String(scholars.length).padStart(2, "0")}
              </span>
              <span className="text-[0.9375rem] font-semibold text-[#455974]">
                Scholar Spotlight
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={isFirst}
                onClick={() => goToIndex(activeIndex - 1)}
                aria-label="Previous scholar"
                className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0b1b36] shadow-sm ring-1 ring-[#d8e5f3] transition-[background-color,transform,color,opacity] duration-150 hover:bg-[#0068d6] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#0b1b36] disabled:active:scale-100"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                disabled={isLast}
                onClick={() => goToIndex(activeIndex + 1)}
                aria-label="Next scholar"
                className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#0b1b36] shadow-sm ring-1 ring-[#d8e5f3] transition-[background-color,transform,color,opacity] duration-150 hover:bg-[#0068d6] hover:text-white active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-[#0b1b36] disabled:active:scale-100"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Static Spotlight Card Container (only inner Lead & Support animate) */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="overflow-hidden rounded-[2.25rem] bg-white shadow-[0_28px_68px_-28px_rgba(11,27,54,0.2)] ring-1 ring-[#d8e5f3]"
          >
            <div className="grid items-stretch lg:grid-cols-12">
              {/* Lead: Graduation & Board-Exam Graphic */}
              <div className="bg-[#eaf2fa] p-4 sm:p-6 lg:col-span-6 lg:p-7">
                <button
                  key={currentScholar.id}
                  type="button"
                  onClick={() => setSelectedScholar(currentScholar)}
                  aria-label={`View full achievement card for ${currentScholar.name}`}
                  className={`focus-ring group relative block aspect-square w-full overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_40px_-20px_rgba(11,27,54,0.22)] ring-1 ring-white/80 ${leadMotionClass}`}
                >
                  <Image
                    src={currentScholar.image}
                    alt={currentScholar.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span
                    aria-hidden="true"
                    className="glass-chrome pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[0.8125rem] font-bold text-[#0b1b36] opacity-90 shadow-sm ring-1 ring-white/80 transition-opacity duration-150 group-hover:opacity-100"
                  >
                    <ZoomIn className="h-3.5 w-3.5 text-[#0068d6]" />
                    View full
                  </span>
                </button>
              </div>

              {/* Support: School, Name, Degree, Awards & Full Description */}
              <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-6 lg:p-10">
                <div
                  key={currentScholar.id}
                  aria-live="polite"
                  className={supportMotionClass}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${ACCENT_STRIPE[currentScholar.accentColor]}`}
                      aria-hidden="true"
                    />
                    <p className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-[#455974]">
                      <School
                        className="h-4 w-4 shrink-0 text-[#0068d6]"
                        aria-hidden="true"
                      />
                      <span>{currentScholar.school}</span>
                    </p>
                  </div>

                  <h2 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.75rem,3vw,2.4rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1b36]">
                    {currentScholar.name}
                  </h2>

                  <p className="mt-2.5 flex items-start gap-2 text-[1rem] font-semibold text-[#0057b8]">
                    <GraduationCap
                      className="mt-0.5 h-5 w-5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{currentScholar.degree}</span>
                  </p>

                  {/* Verified Awards & Licensure Milestones */}
                  <ul className="mt-5 space-y-2.5 rounded-2xl bg-[#fff9eb] p-4 ring-1 ring-[#f7b924]/35 sm:p-5">
                    {currentScholar.awards.map((award, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-[0.9375rem] font-bold leading-snug text-[#0b1b36]"
                      >
                        <Award
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]"
                          aria-hidden="true"
                        />
                        <span>{award}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Full Narrative Description */}
                  <p className="mt-6 text-[1.0625rem] leading-[1.7] text-[#455974]">
                    {currentScholar.description}
                  </p>
                </div>

                {/* Inline Footer Navigation Cue inside card */}
                <div className="mt-8 flex items-center justify-between border-t border-[#e4eef8] pt-5 text-[0.875rem] font-semibold text-[#455974]">
                  <button
                    type="button"
                    disabled={isFirst}
                    onClick={() => goToIndex(activeIndex - 1)}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[#0b1b36] transition-colors duration-150 hover:bg-[#eef5fc] hover:text-[#0068d6] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#0b1b36]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <span className="hidden text-[#6f839c] sm:inline">
                    Swipe or slide to browse
                  </span>
                  <button
                    type="button"
                    disabled={isLast}
                    onClick={() => goToIndex(activeIndex + 1)}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[#0b1b36] transition-colors duration-150 hover:bg-[#eef5fc] hover:text-[#0068d6] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#0b1b36]"
                  >
                    <span>Next scholar</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Controls: Interactive Range Slider + Quick-Jump Portrait Strip */}
          <div className="mt-8 rounded-[2rem] bg-white p-5 shadow-[0_18px_42px_-24px_rgba(11,27,54,0.14)] ring-1 ring-[#d8e5f3] sm:p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <label
                htmlFor={sliderId}
                className="font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-[#0b1b36]"
              >
                Slide to explore scholars
              </label>
              <span className="text-[0.875rem] font-semibold tabular-nums text-[#455974]">
                Showing {activeIndex + 1} of {scholars.length} ·{" "}
                <span className="text-[#0068d6]">{currentScholar.name}</span>
              </span>
            </div>

            <div className="mt-4">
              <input
                id={sliderId}
                type="range"
                min={0}
                max={scholars.length - 1}
                step={1}
                value={activeIndex}
                onChange={(e) => goToIndex(Number(e.target.value))}
                aria-label="Select scholar by slider"
                aria-valuetext={`${currentScholar.name}, scholar ${activeIndex + 1} of ${scholars.length}`}
                className="scholar-range-slider focus-ring"
                style={{
                  background: `linear-gradient(90deg, #0068d6 0%, #1fa8f4 ${sliderPercent}%, #dce8f5 ${sliderPercent}%, #dce8f5 100%)`,
                }}
              />
            </div>

            {/* Compact Portrait Dock for 1-Tap Jumping */}
            <div
              ref={dockRef}
              role="tablist"
              aria-label="Choose a scholar"
              className="projects-carousel-track mt-5 flex gap-3 overflow-x-auto pb-1 pt-1"
            >
              {scholars.map((scholar, index) => {
                const isActive = index === activeIndex;
                const shortName = scholar.name.split(" ")[0];
                return (
                  <button
                    key={scholar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`View ${scholar.name}`}
                    onClick={() => goToIndex(index)}
                    className={`focus-ring group flex w-[84px] shrink-0 flex-col items-center gap-1.5 rounded-2xl p-1.5 transition-[transform,background-color,box-shadow,opacity] duration-200 active:scale-[0.96] ${
                      isActive
                        ? "bg-[#e9f3fe] opacity-100 ring-2 ring-[#0068d6]"
                        : "bg-transparent opacity-70 hover:bg-[#f4f9ff] hover:opacity-100"
                    }`}
                  >
                    <span className="relative h-14 w-14 overflow-hidden rounded-xl bg-[#eaf2fa] ring-1 ring-[#d8e5f3]">
                      <Image
                        src={scholar.image}
                        alt=""
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                    <span
                      className={`max-w-full truncate text-[0.75rem] font-bold ${
                        isActive ? "text-[#0068d6]" : "text-[#455974]"
                      }`}
                    >
                      {shortName}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Native HTML <dialog> lightbox to zoom any scholar's graduation & board-exam graphic */}
      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        {...({ closedby: "any" } as Record<string, string>)}
        onClose={() => {
          if (dialogRef.current) {
            dialogRef.current.returnValue = "";
          }
          setSelectedScholar(null);
        }}
        className="scholar-lightbox"
      >
        {selectedScholar && (
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-4 pb-3">
              <h2
                id={dialogTitleId}
                className="font-[family-name:var(--font-display)] text-[1.125rem] font-extrabold text-[#0b1b36]"
              >
                {selectedScholar.name}
              </h2>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close scholar preview"
                className="focus-ring inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#455974] transition-colors duration-150 hover:bg-[#eef5fc] hover:text-[#0b1b36] active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#eaf2fa]">
              <Image
                src={selectedScholar.image}
                alt={selectedScholar.imageAlt}
                fill
                sizes="(max-width: 768px) 92vw, 680px"
                className="object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
