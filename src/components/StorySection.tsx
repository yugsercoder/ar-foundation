import Image from "next/image";
import { Compass, HeartHandshake } from "lucide-react";
import { SITE_CONTENT } from "@/data/siteContent";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";

export function StorySection() {
  const { missionVision } = SITE_CONTENT;

  return (
    <section
      id="story"
      className="relative scroll-mt-28 overflow-clip bg-[#0b1b36] py-24 text-white sm:py-32"
      style={{
        backgroundImage:
          "radial-gradient(circle at 82% 24%, rgba(31, 168, 244, 0.22), transparent 46%), radial-gradient(circle at 14% 88%, rgba(247, 185, 36, 0.16), transparent 44%)",
      }}
    >
      <SectionHeartBackdrop tone="navy-gold" position="top-right" withTwin />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="scroll-slide-left">
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                {missionVision.heading}
              </h2>

              <p className="mt-6 max-w-[58ch] text-[1.0625rem] leading-[1.7] text-[#c8d8ed]">
                {missionVision.storyParagraph}
              </p>
            </div>

            {/* Mission & Vision side-by-side panels */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="scroll-card-left flex">
                <div className="interactive-card w-full rounded-3xl bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1fa8f4]/20 text-[#60c5ff]">
                      <HeartHandshake className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-[1.125rem] font-extrabold text-white">
                      {missionVision.missionTitle}
                    </h3>
                  </div>
                  <p className="mt-3.5 text-[0.9375rem] leading-[1.65] text-[#d5e3f5]">
                    {missionVision.missionBody}
                  </p>
                </div>
              </div>

              <div className="scroll-card-right flex">
                <div className="interactive-card w-full rounded-3xl bg-white/8 p-6 ring-1 ring-white/15 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f7b924]/20 text-[#fcd34d]">
                      <Compass className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-[1.125rem] font-extrabold text-white">
                      {missionVision.visionTitle}
                    </h3>
                  </div>
                  <p className="mt-3.5 text-[0.9375rem] leading-[1.65] text-[#d5e3f5]">
                    {missionVision.visionBody}
                  </p>
                </div>
              </div>
            </div>

            {/* A & R Core Principles */}
            <div className="scroll-driven-section mt-9 grid gap-7 border-t border-white/15 pt-8 sm:grid-cols-2">
              {missionVision.principles.map((item) => (
                <div key={item.letter}>
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl font-[family-name:var(--font-display)] text-[1.05rem] font-extrabold text-white shadow-lg ${
                        item.letter === "A"
                          ? "bg-[#1fa8f4] shadow-[#1fa8f4]/30"
                          : "bg-[#e54842] shadow-[#e54842]/30"
                      }`}
                    >
                      {item.letter}
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-[1.0625rem] font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[#c8d8ed]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="scroll-slide-right lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.75rem] opacity-55 blur-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(31,168,244,0.42), rgba(247,185,36,0.38), rgba(229,72,66,0.36))",
                }}
              />
              <div className="interactive-card relative rounded-[2.25rem] bg-white p-8 shadow-[0_32px_70px_-18px_rgba(0,0,0,0.45)] sm:p-10">
                <div className="relative aspect-square w-full">
                  <Image
                    src="/images/ar-foundation-logo.png"
                    alt="AR Foundation emblem showing two figures reaching together inside a golden heart"
                    fill
                    sizes="(max-width: 1024px) 85vw, 380px"
                    className="object-contain p-2"
                  />
                </div>
                <p className="mt-6 border-t border-[#eef5fc] pt-5 text-center text-[0.9375rem] font-medium text-[#455974]">
                  Blue for steady trust, coral for human warmth, and a sunlit heart for every child we serve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
