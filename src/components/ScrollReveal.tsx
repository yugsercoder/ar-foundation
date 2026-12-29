"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  /** Set to "card" for individual cards or "section" for larger containers */
  variant?: "section" | "card";
}

export function ScrollReveal({
  children,
  className = "",
  variant = "section",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [fallbackState, setFallbackState] = useState<
    "native" | "hidden" | "visible"
  >("native");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFallbackState("visible");
      return;
    }

    // If browser supports native CSS scroll-driven animations, let CSS handle it on the GPU
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)")
    ) {
      setFallbackState("native");
      return;
    }

    // Graceful IntersectionObserver fallback for older browsers
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setFallbackState("visible");
      return;
    }

    setFallbackState("hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setFallbackState("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const nativeClass =
    variant === "card" ? "scroll-driven-card" : "scroll-driven-section";

  const stateClass =
    fallbackState === "hidden"
      ? "scroll-reveal scroll-reveal-hidden"
      : fallbackState === "visible"
        ? "scroll-reveal scroll-reveal-visible"
        : nativeClass;

  return (
    <div ref={ref} className={`${stateClass} ${className}`}>
      {children}
    </div>
  );
}
