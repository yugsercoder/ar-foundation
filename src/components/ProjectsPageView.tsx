"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { useEffect } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";
import { ProgramsShowcase } from "./ProgramsShowcase";
import { ProjectsCarousel } from "./ProjectsCarousel";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";

interface ProjectsPageViewProps {
  focusRequest: { projectId: string; nonce: number } | null;
  onGoDonate: () => void;
}

const ACCENT_DOT = {
  blue: "bg-[#0068d6]",
  coral: "bg-[#e54842]",
  sun: "bg-[#f7b924]",
} as const;

export function ProjectsPageView({
  focusRequest,
  onGoDonate,
}: ProjectsPageViewProps) {
  useEffect(() => {
    if (!focusRequest) return;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(`project-detail-${focusRequest.projectId}`);
      if (el) {
        el.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "center",
        });
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [focusRequest]);

  return (
    <div>
      {/* Projects page header */}
      <section
        className="hero-scroll-stage relative overflow-clip bg-[#f8fbff] pb-14 pt-[124px] sm:pb-16 sm:pt-[140px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 86% 20%, rgba(31, 168, 244, 0.16), transparent 44%), radial-gradient(circle at 14% 85%, rgba(247, 185, 36, 0.2), transparent 46%)",
        }}
      >
        <SectionHeartBackdrop tone="sun" position="top-right" />

        <div className="hero-scroll-copy relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(2.5rem,5.4vw,4.2rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0b1b36]">
                Our Projects &amp; Gatherings
              </h1>
              <div
                aria-hidden="true"
                className="hero-support mt-5 flex items-center gap-2"
              >
                <span className="h-1.5 w-14 rounded-full bg-[#0068d6]" />
                <span className="h-1.5 w-6 rounded-full bg-[#f7b924]" />
                <span className="h-1.5 w-3 rounded-full bg-[#e54842]" />
              </div>
              <p className="hero-support mt-5 max-w-[56ch] text-[1.0625rem] leading-[1.65] text-[#455974]">
                Every event, scholar assembly, and benefit concert is built to walk beside Filipino families and young dreamers. Explore the full stories behind each milestone below.
              </p>
            </div>

            <div className="hero-support shrink-0">
              <GiveWithHeartButton onClick={onGoDonate} size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive carousel */}
      <ProjectsCarousel focusRequest={focusRequest} />

      {/* Detailed project stories */}
      <section
        aria-label="Detailed project stories"
        className="relative overflow-clip bg-white py-20 sm:py-28"
      >
        <SectionHeartBackdrop tone="coral" position="top-right" withTwin />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0b1b36]">
                Inside every project
              </h2>
              <p className="mt-4 max-w-[58ch] text-[1.0625rem] text-[#455974]">
                A closer look at what each gathering accomplished and how our community came together.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 space-y-10">
            {SITE_CONTENT.projects.map((project, idx) => {
              const isHighlighted = focusRequest?.projectId === project.id;
              const reverse = idx % 2 === 1;
              return (
                <div
                  key={project.id}
                  id={`project-detail-${project.id}`}
                  className={`${reverse ? "scroll-card-right" : "scroll-card-left"} scroll-mt-32`}
                >
                <article
                  className={`interactive-card grid items-center gap-8 rounded-[2.25rem] p-5 sm:p-8 lg:grid-cols-12 ${
                    isHighlighted
                      ? "bg-[#f4f9ff] shadow-[0_24px_60px_-24px_rgba(0,104,214,0.22)] ring-2 ring-[#0068d6]/40"
                      : "bg-[#f8fbff] ring-1 ring-[#d8e5f3]"
                  }`}
                >
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] bg-[#dfecf8] lg:col-span-6 ${
                      reverse ? "lg:order-2" : ""
                    }`}
                  >
                    <div className="scroll-media-zoom relative h-full w-full">
                      <Image
                        src={project.image}
                        alt=""
                        aria-hidden="true"
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="scale-110 object-cover opacity-28 blur-xl"
                      />
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-contain p-3"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${reverse ? "lg:order-1" : ""}`}>
                    <div className="flex flex-wrap items-center gap-2.5 text-[0.9375rem] text-[#455974]">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${ACCENT_DOT[project.accentColor]}`}
                        aria-hidden="true"
                      />
                      <span className="font-bold text-[#0b1b36]">
                        {project.date}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.location}</span>
                    </div>

                    <h3 className="mt-3 font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0b1b36]">
                      {project.title}
                    </h3>

                    <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[#455974]">
                      {project.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#d8e5f3] pt-5">
                      {project.highlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-[0.9375rem] text-[#0b1b36]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0068d6]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ongoing care pillars */}
      <ProgramsShowcase />
    </div>
  );
}
