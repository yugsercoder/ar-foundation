"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SITE_CONTENT } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";

interface NavbarProps {
  onOpenPledge: () => void;
}

export function Navbar({ onOpenPledge }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  // Scroll spy: detect which section the user is currently viewing
  useEffect(() => {
    const sectionIds = SITE_CONTENT.navLinks
      .map((l) => l.href.replace("#", ""))
      .filter(Boolean);

    const updateActiveFromScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      // If near the very bottom of the page, highlight Contact (footer)
      if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 48
      ) {
        setActiveHref("#contact");
        return;
      }

      // Check which section has crossed the top reading offset (~140px below viewport top)
      const offset = 148;
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    window.addEventListener("resize", updateActiveFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
    };
  }, []);

  // Measure active desktop nav link to glide the indicator pill smoothly
  useLayoutEffect(() => {
    const navEl = navRef.current;
    const activeEl = activeHref ? linkRefs.current[activeHref] : null;
    if (!navEl || !activeEl) {
      setPillStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      visible: true,
    });
  }, [activeHref]);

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
          onClick={() => setActiveHref("")}
          className="focus-ring flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full py-1 pr-2"
          aria-label="AR Foundation home"
        >
          <span className="relative h-10 w-10 shrink-0">
            <Image
              src="/images/ar-foundation-mark.png"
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
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden items-center gap-1.5 lg:flex xl:gap-3"
        >
          {/* Gliding active section pill */}
          <span
            aria-hidden="true"
            className="nav-active-pill pointer-events-none absolute bottom-0 top-0 rounded-full bg-[#e6f1fe] ring-1 ring-[#0068d6]/20"
            style={{
              opacity: pillStyle.visible ? 1 : 0,
              width: `${pillStyle.width}px`,
              transform: `translateX(${pillStyle.left}px)`,
            }}
          />

          {SITE_CONTENT.navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                ref={(el) => {
                  linkRefs.current[link.href] = el;
                }}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setActiveHref(link.href)}
                className={`focus-ring relative z-10 whitespace-nowrap rounded-full px-3 py-1.5 text-[0.9375rem] font-semibold transition-colors duration-150 ${
                  isActive
                    ? "text-[#0057b8]"
                    : "text-[#455974] hover:text-[#0b1b36]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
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
            {SITE_CONTENT.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMenuOpen(false);
                  }}
                  className={`focus-ring flex items-center justify-between rounded-2xl px-4 py-3 text-[1.0625rem] font-semibold transition-colors duration-150 active:bg-[#eef5fc] ${
                    isActive
                      ? "bg-[#e6f1fe] text-[#0057b8]"
                      : "text-[#0b1b36]"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-[#0068d6]"
                    />
                  )}
                </a>
              );
            })}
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
