"use client";

import { useCallback, useRef } from "react";
import { triggerLogoBurst } from "./LogoBurstLayer";

interface InteractiveButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "sun";
  size?: "sm" | "md" | "lg";
  burstOnClick?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES = {
  primary: "btn-primary care-btn-blue",
  secondary: "btn-secondary care-btn-light",
  sun: "btn-primary care-btn-sun !bg-[#f7b924] !text-[#0b1b36] hover:!bg-[#fcd34d] !shadow-[0_10px_26px_-8px_rgba(247,185,36,0.48)]",
} as const;

const SIZE_CLASSES = {
  sm: "!px-4 !py-2 !text-[0.875rem]",
  md: "",
  lg: "!px-8 !py-3.5 !text-[1rem]",
} as const;

export function InteractiveButton({
  variant = "primary",
  size = "md",
  burstOnClick = false,
  className = "",
  onPointerMove,
  onClick,
  children,
  type = "button",
  ...rest
}: InteractiveButtonProps) {
  const btnRef = useRef<HTMLButtonElement>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (e.pointerType === "mouse" && btnRef.current) {
        const rect = btnRef.current.getBoundingClientRect();
        btnRef.current.style.setProperty(
          "--spot-x",
          `${(e.clientX - rect.left).toFixed(1)}px`
        );
        btnRef.current.style.setProperty(
          "--spot-y",
          `${(e.clientY - rect.top).toFixed(1)}px`
        );
      }
      onPointerMove?.(e);
    },
    [onPointerMove]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (burstOnClick) {
        triggerLogoBurst(e);
      }
      onClick?.(e);
    },
    [burstOnClick, onClick]
  );

  return (
    <button
      ref={btnRef}
      type={type}
      onPointerMove={handlePointerMove}
      onClick={handleClick}
      className={`care-btn group relative overflow-hidden whitespace-nowrap ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      <span
        aria-hidden="true"
        className="care-btn-spotlight pointer-events-none absolute inset-0 rounded-[inherit]"
      />
      <span
        aria-hidden="true"
        className="care-btn-sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2"
      />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
