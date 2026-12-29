"use client";

import Image from "next/image";
import { Award, GraduationCap, School, X, ZoomIn } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { SITE_CONTENT, type ScholarItem } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";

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
  const [selectedScholar, setSelectedScholar] = useState<ScholarItem | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  useEffect(() => {
    if (!focusRequest) return;
    const el = document.getElementById(`scholar-${focusRequest.scholarId}`);
    if (el) {
      el.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "center",
      });
    }
  }, [focusRequest]);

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
        <SectionHeartBackdrop tone="navy-sky" position="top-right" />

        <div className="hero-scroll-copy relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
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
                Behind every graduation cap, academic honor, and licensure board exam pass is a determined student lifted up by a caring community. Celebrate the milestones of AR Foundation&apos;s proud scholars below.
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

      {/* Full Deduplicated Scholars Gallery */}
      <section
        aria-label="AR Foundation scholars showcase"
        className="relative overflow-clip bg-[#f4f9ff] py-16 sm:py-24"
      >
        <SectionHeartBackdrop tone="sun" position="top-left" withTwin />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {SITE_CONTENT.scholars.map((scholar, idx) => (
              <div
                key={scholar.id}
                id={`scholar-${scholar.id}`}
                className={`${idx % 2 === 0 ? "scroll-card-left" : "scroll-card-right"} flex scroll-mt-28`}
              >
                <article className="interactive-card group flex w-full flex-col rounded-[2.25rem] bg-white shadow-[0_24px_56px_-26px_rgba(11,27,54,0.18)] ring-1 ring-[#d8e5f3]">
                  {/* Clickable full square graduation graphic */}
                  <button
                    type="button"
                    onClick={() => setSelectedScholar(scholar)}
                    aria-label={`View full achievement card for ${scholar.name}`}
                    className="focus-ring relative aspect-square w-full overflow-hidden bg-[#eaf2fa] text-left"
                  >
                    <div className="scroll-media-zoom relative h-full w-full">
                      <Image
                        src={scholar.image}
                        alt={scholar.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="glass-chrome pointer-events-none absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.8125rem] font-bold text-[#0b1b36] opacity-90 shadow-sm ring-1 ring-white/80 transition-opacity duration-150 group-hover:opacity-100"
                    >
                      <ZoomIn className="h-3.5 w-3.5 text-[#0068d6]" />
                      View full
                    </span>
                  </button>

                  {/* Structured Scholar Achievements & Lorem Ipsum Story */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${ACCENT_STRIPE[scholar.accentColor]}`}
                          aria-hidden="true"
                        />
                        <p className="flex items-center gap-1.5 text-[0.9375rem] font-semibold text-[#455974]">
                          <School className="h-4 w-4 shrink-0 text-[#0068d6]" aria-hidden="true" />
                          <span>{scholar.school}</span>
                        </p>
                      </div>

                      <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-[1.5rem] font-extrabold leading-tight tracking-[-0.025em] text-[#0b1b36]">
                        {scholar.name}
                      </h2>

                      <p className="mt-1.5 flex items-start gap-2 text-[0.9375rem] font-semibold text-[#0057b8]">
                        <GraduationCap
                          className="mt-0.5 h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{scholar.degree}</span>
                      </p>

                      {/* Verified Awards & Licensure Milestones */}
                      <ul className="mt-4 space-y-2 rounded-2xl bg-[#fff9eb] p-4 ring-1 ring-[#f7b924]/35">
                        {scholar.awards.map((award, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-[0.9375rem] font-bold leading-snug text-[#0b1b36]"
                          >
                            <Award
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#d97706]"
                              aria-hidden="true"
                            />
                            <span>{award}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-5 text-[1rem] leading-[1.65] text-[#455974]">
                        {scholar.description}
                      </p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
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
