import Image from "next/image";
import { SITE_CONTENT } from "@/data/siteContent";
import { ScrollReveal } from "./ScrollReveal";

export function StorySection() {
  return (
    <section
      id="story"
      className="relative scroll-mt-28 overflow-hidden bg-[#0b1b36] py-24 text-white sm:py-32"
      style={{
        backgroundImage:
          "radial-gradient(circle at 82% 24%, rgba(31, 168, 244, 0.22), transparent 46%), radial-gradient(circle at 14% 88%, rgba(247, 185, 36, 0.16), transparent 44%)",
      }}
    >
      <ScrollReveal className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              {SITE_CONTENT.story.heading}
            </h2>

            <div className="mt-7 space-y-5 text-[1.0625rem] leading-[1.7] text-[#c8d8ed]">
              {SITE_CONTENT.story.paragraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[58ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid gap-8 border-t border-white/15 pt-9 sm:grid-cols-2">
              {SITE_CONTENT.story.principles.map((item) => (
                <div key={item.letter}>
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl font-[family-name:var(--font-display)] text-[1.1rem] font-extrabold text-white shadow-lg ${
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
                  <p className="mt-3.5 text-[0.9375rem] leading-[1.65] text-[#c8d8ed]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              {/* Soft sunlit halo behind the emblem showcase */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[2.75rem] opacity-55 blur-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(31,168,244,0.42), rgba(247,185,36,0.38), rgba(229,72,66,0.36))",
                }}
              />
              <div className="relative overflow-hidden rounded-[2.25rem] bg-white p-8 shadow-[0_32px_70px_-18px_rgba(0,0,0,0.45)] sm:p-10">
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
      </ScrollReveal>
    </section>
  );
}
