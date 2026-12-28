"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedTabsProps<T extends string> {
  options: readonly SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  roleType?: "tablist" | "radiogroup";
  size?: "sm" | "md";
  theme?: "light" | "dark";
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  roleType = "tablist",
  size = "md",
  theme = "light",
}: SegmentedTabsProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [clipInset, setClipInset] = useState("inset(0 100% 0 0 round 9999px)");
  const [ready, setReady] = useState(false);

  const activeIndex = Math.max(
    0,
    options.findIndex((opt) => opt.value === value)
  );

  const updateClip = () => {
    const container = containerRef.current;
    const activeEl = itemRefs.current[activeIndex];
    if (!container || !activeEl) return;

    const containerWidth = container.offsetWidth;
    if (containerWidth === 0) return;

    const leftPct = (activeEl.offsetLeft / containerWidth) * 100;
    const rightPct =
      100 - ((activeEl.offsetLeft + activeEl.offsetWidth) / containerWidth) * 100;

    setClipInset(
      `inset(0 ${Math.max(0, rightPct).toFixed(2)}% 0 ${Math.max(0, leftPct).toFixed(2)}% round 9999px)`
    );
  };

  useLayoutEffect(() => {
    updateClip();
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, options.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => updateClip());
    ro.observe(container);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  const itemRole = roleType === "tablist" ? "tab" : "radio";
  const padClass =
    size === "sm"
      ? "px-3.5 py-1.5 text-[0.9375rem]"
      : "px-3 py-1.5 text-[0.9375rem] sm:px-4 sm:py-2";

  const trackBg = theme === "dark" ? "bg-white/15 ring-1 ring-white/15" : "bg-[#eef5fc]";
  const inactiveText =
    theme === "dark"
      ? "text-white/80 hover:text-white"
      : "text-[#455974] hover:text-[#0b1b36]";
  const activeBg =
    theme === "dark"
      ? "bg-white shadow-[0_4px_14px_-2px_rgba(11,27,54,0.3)]"
      : "bg-white shadow-[0_2px_10px_-2px_rgba(15,29,54,0.16)]";

  return (
    <div
      role={roleType}
      aria-label={ariaLabel}
      className={`inline-flex rounded-full p-1 ${trackBg}`}
    >
      <div ref={containerRef} className="relative flex items-center">
        {/* Base interactive layer (inactive text color) */}
        {options.map((opt, idx) => {
          const isSelected = opt.value === value;
          return (
            <button
              key={opt.value}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              role={itemRole}
              aria-selected={roleType === "tablist" ? isSelected : undefined}
              aria-checked={roleType === "radiogroup" ? isSelected : undefined}
              onClick={() => onChange(opt.value)}
              className={`focus-ring relative z-10 rounded-full font-semibold transition-colors duration-150 active:scale-[0.97] ${inactiveText} ${padClass}`}
            >
              {opt.label}
            </button>
          );
        })}

        {/* Duplicated active layer revealed via clip-path so pill & text color glide in sync */}
        <div
          aria-hidden="true"
          className={`segmented-active-copy pointer-events-none absolute inset-0 z-20 flex items-center rounded-full ${activeBg} ${
            ready ? "segmented-active-animated" : ""
          }`}
          style={{ clipPath: clipInset }}
        >
          {options.map((opt) => (
            <span
              key={opt.value}
              className={`rounded-full font-semibold text-[#005ec4] ${padClass}`}
            >
              {opt.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
