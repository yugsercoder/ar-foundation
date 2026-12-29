import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONTENT, type PageId } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onGoDonate: () => void;
}

export function Footer({ onNavigate, onGoDonate }: FooterProps) {
  return (
    <footer
      id="contact"
      className="relative scroll-mt-28 overflow-clip bg-[#0b1b36] text-white"
      style={{
        paddingBottom: "calc(2.5rem + env(safe-area-inset-bottom, 0px))",
        backgroundImage:
          "radial-gradient(circle at 20% 0%, rgba(247, 185, 36, 0.16), transparent 40%), radial-gradient(circle at 85% 10%, rgba(31, 168, 244, 0.18), transparent 42%)",
      }}
    >
      <SectionHeartBackdrop tone="navy-gold" position="top-right" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pt-20 sm:px-8 sm:pt-24">
        <div className="scroll-driven-section flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
              Ready to walk alongside a family with AR Foundation?
            </h2>
            <p className="mt-4 text-[1.0625rem] text-[#c8d8ed]">
              Scan to donate, explore our projects, or share a word of encouragement. Every act of care matters.
            </p>
          </div>
          <GiveWithHeartButton onClick={onGoDonate} variant="sun" size="lg" />
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 shrink-0">
                <Image
                  src="/images/ar-foundation-mark.png"
                  alt="AR Foundation logo"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <span className="font-[family-name:var(--font-display)] text-[1.2rem] font-extrabold tracking-[-0.02em] text-white">
                AR Foundation
              </span>
            </div>
            <p className="mt-4 max-w-[40ch] text-[0.9375rem] text-[#c8d8ed]">
              Placeholder footer summary: Replace this line with your official nonprofit registration details and mission statement.
            </p>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-white">
              Reach us
            </h3>
            <ul className="mt-4 space-y-3 text-[0.9375rem] text-[#c8d8ed]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#f7b924]" aria-hidden="true" />
                <span>{SITE_CONTENT.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#f7b924]" aria-hidden="true" />
                <span>{SITE_CONTENT.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#f7b924]" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONTENT.contact.email}`}
                  className="underline-offset-4 hover:text-white hover:underline"
                >
                  {SITE_CONTENT.contact.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-white">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-[#c8d8ed]">
              {SITE_CONTENT.pageTabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(tab.id)}
                    className="transition-colors duration-150 hover:text-white"
                  >
                    {tab.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[0.9375rem] text-[#9fb5d1] sm:flex-row">
          <p>© {new Date().getFullYear()} AR Foundation. All rights reserved.</p>
          <p>{SITE_CONTENT.contact.hours}</p>
        </div>
      </div>
    </footer>
  );
}
