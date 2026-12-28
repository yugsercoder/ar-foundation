import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONTENT } from "@/data/siteContent";
import { triggerLogoBurst } from "./LogoBurstLayer";

interface FooterProps {
  onOpenPledge: () => void;
}

export function Footer({ onOpenPledge }: FooterProps) {
  return (
    <footer
      id="contact"
      className="scroll-mt-24 border-t border-[#dde8f3] bg-[#0f1d36] text-white"
      style={{ paddingBottom: "calc(2.5rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/15 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.15] tracking-[-0.025em] text-white">
              Ready to walk alongside a family with AR Foundation?
            </h2>
            <p className="mt-3 text-[1.0625rem] text-[#c7d7eb]">
              Whether you give monthly, volunteer a Saturday morning, or share a word of encouragement, your reach matters.
            </p>
          </div>
          <button
            type="button"
            onClick={(e) => {
              triggerLogoBurst(e);
              onOpenPledge();
            }}
            className="btn-primary !bg-[#f5b82e] !text-[#0f1d36] hover:!bg-[#fcd34d]"
          >
            {SITE_CONTENT.primaryCta}
          </button>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white p-0.5">
                <Image
                  src="/images/ar-foundation-logo.jpg"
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
            <p className="mt-4 max-w-[40ch] text-[0.9375rem] text-[#c7d7eb]">
              Placeholder footer summary: Replace this line with your official nonprofit registration details and mission statement.
            </p>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-white">
              Reach us
            </h3>
            <ul className="mt-4 space-y-3 text-[0.9375rem] text-[#c7d7eb]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#f5b82e]" aria-hidden="true" />
                <span>{SITE_CONTENT.contact.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#f5b82e]" aria-hidden="true" />
                <span>{SITE_CONTENT.contact.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#f5b82e]" aria-hidden="true" />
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
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem] text-[#c7d7eb]">
              {SITE_CONTENT.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-150 hover:text-white"
                  >
                    {link.label}
                  </a>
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
