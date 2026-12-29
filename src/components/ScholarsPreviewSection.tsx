"use client";

import Image from "next/image";
import { ArrowRight, Award, GraduationCap } from "lucide-react";
import { SITE_CONTENT } from "@/data/siteContent";
import { InteractiveButton } from "./InteractiveButton";

interface ScholarsPreviewSectionProps {
  onMeetAllScholars: () => void;
}

export function ScholarsPreviewSection({
  onMeetAllScholars,
}: ScholarsPreviewSectionProps) {
  // Spotlight 4 scholars on Home so visitors immediately see the diversity of graduates & board passers
  const featured = SITE_CONTENT.scholars.slice(0, 4);

  return (
    <section
      id="meet-our-scholars"
      aria-label="Meet Our Scholars"
      className="relative overflow-clip bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="scroll-driven-section flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.8vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#0b1b36]">
              Meet Our Scholars
            </h2>
            <p className="mt-4 max-w-[56ch] text-[1.0625rem] text-[#455974]">
              Celebrating AR Foundation graduates, academic honor awardees, and licensed professionals turning hard work into bright futures.
            </p>
          </div>

          <InteractiveButton
            variant="primary"
            onClick={onMeetAllScholars}
            className="self-start sm:self-end"
          >
            <span>Meet all scholars</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </InteractiveButton>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((scholar) => (
            <div key={scholar.id} className="scroll-driven-card flex">
              <button
                type="button"
                onClick={onMeetAllScholars}
                aria-label={`Meet ${scholar.name} and all AR Foundation scholars`}
                className="focus-ring group flex w-full cursor-pointer flex-col overflow-hidden rounded-[2rem] bg-[#f8fbff] text-left shadow-[0_18px_46px_-24px_rgba(11,27,54,0.16)] ring-1 ring-[#d8e5f3] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_26px_58px_-24px_rgba(11,27,54,0.22)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#eaf2fa]">
                  <Image
                    src={scholar.image}
                    alt={scholar.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-[1.125rem] font-extrabold leading-snug text-[#0b1b36]">
                      {scholar.name}
                    </h3>
                    <p className="mt-1 flex items-start gap-1.5 text-[0.875rem] leading-snug text-[#455974]">
                      <GraduationCap
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0068d6]"
                        aria-hidden="true"
                      />
                      <span>{scholar.degree}</span>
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
      </div>
    </section>
  );
}
