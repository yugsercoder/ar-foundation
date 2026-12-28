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
}

export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  roleType = "tablist",
  size = "md",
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

  return (
    <div
      role={roleType}
      aria-label={ariaLabel}
      className="inline-flex rounded-full bg-[#eef5fc] p-1"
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
              className={`focus-ring relative z-10 rounded-full font-semibold text-[#4b5e78] transition-colors duration-150 hover:text-[#0f1d36] active:scale-[0.97] ${padClass}`}
            >
              {opt.label}
            </button>
          );
        })}

        {/* Duplicated active layer revealed via clip-path so pill & text color glide in sync */}
        <div
          aria-hidden="true"
          className={`segmented-active-copy pointer-events-none absolute inset-0 z-20 flex items-center rounded-full bg-white shadow-[0_2px_10px_-2px_rgba(15,29,54,0.16)] ${
            ready ? "segmented-active-animated" : ""
          }`}
          style={{ clipPath: clipInset }}
        >
          {options.map((opt) => (
            <span
              key={opt.value}
              className={`rounded-full font-semibold text-[#0759ad] ${padClass}`}
            >
              {opt.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
