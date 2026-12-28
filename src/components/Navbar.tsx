"use client";

import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";

interface NavbarProps {
  onOpenPledge: () => void;
  onHighlightLatestEvent: () => void;
}

export function Navbar({ onOpenPledge, onHighlightLatestEvent }: NavbarProps) {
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
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200 ${
        scrolled || menuOpen
          ? "border-b border-[#dde8f3] bg-[#f8fbff]/92 shadow-[0_8px_24px_-16px_rgba(15,29,54,0.18)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      {/* Top Latest Event Headline Bar */}
      <div
        className="bg-[#0f1d36] text-white"
        style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
      >
        <div className="mx-auto flex min-h-[42px] max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-[0.875rem] leading-snug sm:px-8">
          <span className="font-[family-name:var(--font-display)] font-bold text-[#fcd34d]">
            {SITE_CONTENT.latestEvent.highlight}
          </span>
          <span className="hidden text-white/85 md:inline">
            {SITE_CONTENT.latestEvent.summary}
          </span>
          <a
            href="#projects"
            onClick={() => {
              setMenuOpen(false);
              onHighlightLatestEvent();
            }}
            className="focus-ring inline-flex items-center gap-1 rounded-md font-semibold text-white underline decoration-[#fcd34d]/70 underline-offset-4 transition-colors duration-150 hover:text-[#fcd34d]"
          >
            <span>{SITE_CONTENT.latestEvent.ctaLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#"
          className="focus-ring flex items-center gap-3 rounded-xl py-1"
          aria-label="AR Foundation home"
        >
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white p-0.5 shadow-sm ring-1 ring-[#dde8f3]">
            <Image
              src="/images/ar-foundation-logo.jpg"
              alt="AR Foundation emblem"
              fill
              sizes="44px"
              priority
              className="object-contain"
            />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[1.25rem] font-extrabold tracking-[-0.03em] text-[#0f1d36]">
            <span className="text-[#0b7be6]">AR</span> Foundation
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {SITE_CONTENT.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring rounded-lg px-1 py-1 text-[0.9375rem] font-medium text-[#4b5e78] transition-colors duration-150 hover:text-[#0f1d36]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <GiveWithHeartButton onClick={onOpenPledge} size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#0f1d36] transition-colors duration-150 hover:bg-[#eef5fc] active:scale-95 lg:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="border-t border-[#dde8f3] bg-[#f8fbff] px-5 pb-6 pt-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {SITE_CONTENT.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="focus-ring rounded-xl px-3 py-3 text-[1.0625rem] font-medium text-[#0f1d36] transition-colors duration-150 active:bg-[#eef5fc]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-[#dde8f3]">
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
