"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SITE_CONTENT } from "@/data/siteContent";
import { ScrollReveal } from "./ScrollReveal";

interface EventsPreviewSectionProps {
  onReadMoreProject: (projectId: string) => void;
  onViewAllProjects: () => void;
}

const ACCENT_DOT = {
  blue: "bg-[#0068d6]",
  coral: "bg-[#e54842]",
  sun: "bg-[#f7b924]",
} as const;

export function EventsPreviewSection({
  onReadMoreProject,
  onViewAllProjects,
}: EventsPreviewSectionProps) {
  return (
    <section
      id="events-preview"
      aria-label="Foundation events"
      className="bg-[#eef5fc] py-24 sm:py-32"
    >
      <ScrollReveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1b36]">
              Gatherings and events shaping our community
            </h2>
            <p className="mt-4 max-w-[56ch] text-[1.0625rem] text-[#455974]">
              Explore highlights from AR Foundation celebrations, scholar assemblies, and benefit concerts. Select any event to read the full story.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllProjects}
            className="focus-ring inline-flex items-center gap-2 self-start rounded-full bg-white px-5 py-2.5 font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-[#0068d6] shadow-sm ring-1 ring-[#d8e5f3] transition-[background-color,color,transform] duration-150 hover:bg-[#0068d6] hover:text-white active:scale-[0.97] sm:self-end"
          >
            <span>See all projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SITE_CONTENT.projects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_50px_-24px_rgba(11,27,54,0.16)] ring-1 ring-[#d8e5f3] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_28px_60px_-24px_rgba(11,27,54,0.22)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#dfecf8]">
                <Image
                  src={project.image}
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="scale-110 object-cover opacity-28 blur-xl"
                />
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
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

                  <h3 className="mt-2.5 font-[family-name:var(--font-display)] text-[1.35rem] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#0b1b36]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-[1.0625rem] text-[#455974]">
                    {project.shortSummary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#eef5fc]">
                  <button
                    type="button"
                    onClick={() => onReadMoreProject(project.id)}
                    className="focus-ring inline-flex items-center gap-1.5 rounded-lg py-1 font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-[#0068d6] transition-colors duration-150 hover:text-[#004fa8] active:scale-[0.97]"
                  >
                    <span>Read more</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
