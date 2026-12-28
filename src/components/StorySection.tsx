import Image from "next/image";
import { SITE_CONTENT } from "@/data/siteContent";

export function StorySection() {
  return (
    <section
      id="story"
      className="scroll-mt-24 border-t border-[#dde8f3] bg-[#f8fbff] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f1d36]">
              {SITE_CONTENT.story.heading}
            </h2>

            <div className="mt-6 space-y-4 text-[1.0625rem] text-[#4b5e78]">
              {SITE_CONTENT.story.paragraphs.map((paragraph, index) => (
                <p key={index} className="max-w-[60ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 grid gap-6 border-t border-[#dde8f3] pt-8 sm:grid-cols-2">
              {SITE_CONTENT.story.principles.map((item) => (
                <div key={item.letter}>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl font-[family-name:var(--font-display)] text-[1.0625rem] font-extrabold text-white ${
                        item.letter === "A" ? "bg-[#0b7be6]" : "bg-[#e54842]"
                      }`}
                    >
                      {item.letter}
                    </span>
                    <h3 className="font-[family-name:var(--font-display)] text-[1.0625rem] font-bold text-[#0f1d36]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[0.9375rem] text-[#4b5e78]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-[#dde8f3] bg-white p-8 shadow-[0_20px_50px_-24px_rgba(15,29,54,0.12)] sm:p-10">
              <div className="relative aspect-square w-full">
                <Image
                  src="/images/ar-foundation-logo.jpg"
                  alt="AR Foundation emblem showing two figures reaching together inside a golden heart"
                  fill
                  sizes="(max-width: 1024px) 85vw, 380px"
                  className="object-contain"
                />
              </div>
              <p className="mt-6 border-t border-[#eef5fc] pt-5 text-center text-[0.9375rem] text-[#4b5e78]">
                Blue for steady trust, coral for human warmth, and a sunlit heart for every child we serve.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
