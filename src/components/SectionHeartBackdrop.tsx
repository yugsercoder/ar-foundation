interface SectionHeartBackdropProps {
  tone?: "sun" | "blue" | "coral" | "navy-gold" | "navy-sky";
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  withTwin?: boolean;
}

const TONE_STYLES = {
  sun: {
    stroke: "#f59e0b",
    twinStroke: "#e54842",
    opacityClass: "opacity-[0.14]",
    twinOpacityClass: "opacity-[0.09]",
  },
  blue: {
    stroke: "#0068d6",
    twinStroke: "#1fa8f4",
    opacityClass: "opacity-[0.1]",
    twinOpacityClass: "opacity-[0.08]",
  },
  coral: {
    stroke: "#e54842",
    twinStroke: "#f59e0b",
    opacityClass: "opacity-[0.11]",
    twinOpacityClass: "opacity-[0.09]",
  },
  "navy-gold": {
    stroke: "#f7b924",
    twinStroke: "#60c5ff",
    opacityClass: "opacity-[0.11]",
    twinOpacityClass: "opacity-[0.08]",
  },
  "navy-sky": {
    stroke: "#60c5ff",
    twinStroke: "#f7b924",
    opacityClass: "opacity-[0.11]",
    twinOpacityClass: "opacity-[0.08]",
  },
} as const;

const POSITION_CLASSES = {
  "top-right": "-right-24 top-6 sm:-right-20 sm:top-8",
  "top-left": "-left-24 top-6 sm:-left-20 sm:top-8",
  "bottom-right": "-right-24 bottom-4 sm:-right-20 sm:bottom-6",
  "bottom-left": "-left-24 bottom-4 sm:-left-20 sm:bottom-6",
} as const;

const TWIN_POSITION_CLASSES = {
  "top-right": "-left-16 bottom-12",
  "top-left": "-right-16 bottom-12",
  "bottom-right": "-left-16 top-14",
  "bottom-left": "-right-16 top-14",
} as const;

export function SectionHeartBackdrop({
  tone = "sun",
  position = "top-right",
  withTwin = false,
}: SectionHeartBackdropProps) {
  const palette = TONE_STYLES[tone];
  const isLeft = position.includes("left");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 select-none overflow-clip"
    >
      {/* Primary dashed AR Foundation heart watermark with subtle scroll-scrubbed float */}
      <svg
        viewBox="0 0 800 520"
        className={`heart-backdrop-float absolute h-[340px] w-[420px] sm:h-[420px] sm:w-[520px] ${
          POSITION_CLASSES[position]
        } ${palette.opacityClass} ${
          isLeft ? "heart-float-reverse" : "heart-float-forward"
        }`}
        fill="none"
      >
        <path
          d="M400 470C270 375 130 295 130 185C130 112 188 60 258 60C320 60 368 100 400 156C432 100 480 60 542 60C612 60 670 112 670 185C670 295 530 375 400 470Z"
          stroke={palette.stroke}
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="34 22"
        />
      </svg>

      {/* Optional smaller companion heart on the opposite corner for balanced warmth */}
      {withTwin && (
        <svg
          viewBox="0 0 800 520"
          className={`heart-backdrop-float absolute hidden h-[220px] w-[270px] lg:block ${
            TWIN_POSITION_CLASSES[position]
          } ${palette.twinOpacityClass} ${
            isLeft ? "heart-float-forward" : "heart-float-reverse"
          }`}
          fill="none"
        >
          <path
            d="M400 470C270 375 130 295 130 185C130 112 188 60 258 60C320 60 368 100 400 156C432 100 480 60 542 60C612 60 670 112 670 185C670 295 530 375 400 470Z"
            stroke={palette.twinStroke}
            strokeWidth="24"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="34 24"
          />
        </svg>
      )}
    </div>
  );
}
