"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { SITE_CONTENT, type PageId } from "@/data/siteContent";
import { GiveWithHeartButton } from "./GiveWithHeartButton";

interface NavbarProps {
  activePage: PageId;
  transitionNonce: number;
  onNavigate: (page: PageId) => void;
  onGoDonate: () => void;
}

export function Navbar({
  activePage,
  transitionNonce,
  onNavigate,
  onGoDonate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pillStyle, setPillStyle] = useState<{
    left: number;
    width: number;
    visible: boolean;
  }>({ left: 0, width: 0, visible: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useLayoutEffect(() => {
    const updatePill = () => {
      const activeEl = tabRefs.current[activePage];
      if (!activeEl || activeEl.offsetWidth === 0) return;
      setPillStyle({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        visible: true,
      });
    };

    updatePill();
    window.addEventListener("resize", updatePill, { passive: true });
    return () => window.removeEventListener("resize", updatePill);
  }, [activePage]);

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
      {/* Native CSS scroll-driven tri-color reading progress ribbon */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, #0068d6 0%, #f7b924 55%, #e54842 100%)",
        }}
      />

      <div
        className={`glass-chrome mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 rounded-full px-4 transition-[box-shadow,border-color,background-color] duration-200 sm:px-6 ${
          scrolled || menuOpen
            ? "border border-white/80 shadow-[0_14px_38px_-14px_rgba(11,27,54,0.22)]"
            : "border border-[#d8e5f3]/80 shadow-[0_8px_24px_-16px_rgba(11,27,54,0.12)]"
        }`}
      >
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="focus-ring flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full py-1 pr-2 text-left"
          aria-label="AR Foundation home"
        >
          <span
            key={transitionNonce}
            className={`relative h-10 w-10 shrink-0 ${
              transitionNonce > 0 ? "arf-nav-logo-hop" : ""
            }`}
          >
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
        </button>

        {/* Multi-page top bar navigation with gliding active pill */}
        <nav
          ref={navRef}
          aria-label="Page navigation"
          className="relative hidden items-center gap-1 rounded-full bg-[#f1f6fc]/80 p-1 lg:flex"
        >
          <span
            aria-hidden="true"
            className="nav-active-pill pointer-events-none absolute bottom-1 left-0 top-1 rounded-full bg-white shadow-[0_3px_12px_-3px_rgba(11,27,54,0.16)] ring-1 ring-[#0068d6]/15"
            style={{
              opacity: pillStyle.visible ? 1 : 0,
              width: `${pillStyle.width}px`,
              transform: `translateX(${pillStyle.left}px)`,
            }}
          />

          {SITE_CONTENT.pageTabs.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => onNavigate(tab.id)}
                className={`focus-ring relative z-10 whitespace-nowrap rounded-full px-4 py-1.5 text-[0.9375rem] font-bold transition-colors duration-150 active:scale-[0.97] xl:px-5 ${
                  isActive
                    ? "text-[#0068d6]"
                    : "text-[#455974] hover:text-[#0b1b36]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden shrink-0 lg:block">
          <GiveWithHeartButton onClick={onGoDonate} size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          data-open={menuOpen}
          className="burger-btn focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0b1b36] transition-colors duration-150 hover:bg-[#eef5fc] active:scale-95 lg:hidden"
        >
          <span
            aria-hidden="true"
            className="relative flex h-4 w-5 flex-col items-center justify-center"
          >
            <span className="burger-line burger-line-top absolute h-[2px] w-5 rounded-full bg-current" />
            <span className="burger-line burger-line-mid absolute h-[2px] w-5 rounded-full bg-current" />
            <span className="burger-line burger-line-bot absolute h-[2px] w-5 rounded-full bg-current" />
          </span>
        </button>
      </div>

      <nav
        id="mobile-nav-panel"
        aria-label="Mobile page navigation"
        aria-hidden={!menuOpen}
        data-open={menuOpen}
        className="mobile-menu-panel glass-chrome mx-auto mt-2.5 max-w-6xl rounded-3xl border border-white/80 p-4 shadow-[0_20px_48px_-16px_rgba(11,27,54,0.22)] lg:hidden"
      >
        <div className="flex flex-col gap-1">
          {SITE_CONTENT.pageTabs.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                tabIndex={menuOpen ? 0 : -1}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  onNavigate(tab.id);
                  setMenuOpen(false);
                }}
                className={`focus-ring flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-[1.0625rem] font-bold transition-colors duration-150 active:bg-[#eef5fc] ${
                  isActive ? "bg-[#e6f1fe] text-[#0068d6]" : "text-[#0b1b36]"
                }`}
              >
                <span>{tab.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full bg-[#0068d6]"
                  />
                )}
              </button>
            );
          })}
        </div>
        <div className="mt-4 border-t border-[#d8e5f3] pt-4">
          <GiveWithHeartButton
            onClick={() => {
              setMenuOpen(false);
              onGoDonate();
            }}
            className="w-full"
          />
        </div>
      </nav>
    </header>
  );
}
