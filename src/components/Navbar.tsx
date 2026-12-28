"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";

interface NavbarProps {
  onOpenPledge: () => void;
}

export function Navbar({ onOpenPledge }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4"
      style={{ paddingTop: "calc(0.75rem + env(safe-area-inset-top, 0px))" }}
    >
      <div
        className={`glass-chrome mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-6 rounded-full px-4 transition-[box-shadow,border-color,background-color] duration-200 sm:px-6 ${
          scrolled || menuOpen
            ? "border border-white/80 shadow-[0_14px_38px_-14px_rgba(11,27,54,0.22)]"
            : "border border-[#d8e5f3]/80 shadow-[0_8px_24px_-16px_rgba(11,27,54,0.12)]"
        }`}
      >
        <a
          href="#"
          className="focus-ring flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full py-1 pr-2"
          aria-label="AR Foundation home"
        >
          <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5 shadow-sm ring-1 ring-[#d8e5f3]">
            <Image
              src="/images/ar-foundation-logo.jpg"
              alt="AR Foundation emblem"
              fill
              sizes="40px"
              priority
              className="object-contain"
            />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[1.18rem] font-extrabold tracking-[-0.03em] text-[#0b1b36]">
            <span className="text-[#0068d6]">AR</span> Foundation
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 xl:gap-4 lg:flex"
        >
          {SITE_CONTENT.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring whitespace-nowrap rounded-full px-3 py-1.5 text-[0.9375rem] font-semibold text-[#455974] transition-colors duration-150 hover:bg-[#eef5fc] hover:text-[#0b1b36]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <GiveWithHeartButton onClick={onOpenPledge} size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0b1b36] transition-colors duration-150 hover:bg-[#eef5fc] active:scale-95 lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="glass-chrome mx-auto mt-2.5 max-w-6xl rounded-3xl border border-white/80 p-4 shadow-[0_20px_48px_-16px_rgba(11,27,54,0.22)] lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {SITE_CONTENT.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="focus-ring rounded-2xl px-4 py-3 text-[1.0625rem] font-semibold text-[#0b1b36] transition-colors duration-150 active:bg-[#eef5fc]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 border-t border-[#d8e5f3] pt-4">
            <GiveWithHeartButton
              onClick={() => {
                setMenuOpen(false);
                onOpenPledge();
              }}
              className="w-full"
            />
          </div>
        </nav>
      )}
    </header>
  );
}
