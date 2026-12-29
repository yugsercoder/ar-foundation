"use client";

import { useEffect, useState } from "react";

interface ClickSpark {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE_SELECTOR =
  'button, a, [role="button"], [role="tab"], [role="radio"], summary, input[type="range"]';

export function ClickSparkLayer() {
  const [sparks, setSparks] = useState<ClickSpark[]>([]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      const target = event.target as HTMLElement | null;
      if (!target) return;

      // Skip areas that already spawn their own custom pointer-down bloom (e.g. Warmth Heart stage)
      if (target.closest('[data-no-click-spark="true"]')) return;

      const interactive = target.closest(INTERACTIVE_SELECTOR) as HTMLElement | null;
      if (!interactive) return;
      if (
        interactive instanceof HTMLButtonElement &&
        interactive.disabled
      ) {
        return;
      }

      const id = Date.now() + Math.random();
      const spark: ClickSpark = {
        id,
        x: event.clientX,
        y: event.clientY,
      };

      setSparks((prev) => [...prev.slice(-8), spark]);

      window.setTimeout(() => {
        setSparks((prev) => prev.filter((item) => item.id !== id));
      }, 460);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  if (sparks.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
    >
      {sparks.map((spark) => (
        <span
          key={spark.id}
          className="click-spark-origin fixed left-0 top-0"
          style={{
            left: `${spark.x}px`,
            top: `${spark.y}px`,
          }}
        >
          <span className="click-spark-ring" />
          <span
            className="click-spark-dot"
            style={
              {
                "--spark-x": "18px",
                "--spark-y": "-14px",
                backgroundColor: "#0068d6",
              } as React.CSSProperties
            }
          />
          <span
            className="click-spark-dot"
            style={
              {
                "--spark-x": "-18px",
                "--spark-y": "-12px",
                backgroundColor: "#f7b924",
              } as React.CSSProperties
            }
          />
          <span
            className="click-spark-dot"
            style={
              {
                "--spark-x": "15px",
                "--spark-y": "16px",
                backgroundColor: "#e54842",
              } as React.CSSProperties
            }
          />
          <span
            className="click-spark-dot"
            style={
              {
                "--spark-x": "-16px",
                "--spark-y": "15px",
                backgroundColor: "#1fa8f4",
              } as React.CSSProperties
            }
          />
        </span>
      ))}
    </div>
  );
}
