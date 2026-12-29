interface SectionHeartBackdropProps {
  tone?: "sun" | "blue" | "coral" | "navy-gold" | "navy-sky";
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  withTwin?: boolean;
}

const TONE_STYLES = {
  sun: {
    opacityClass: "opacity-[0.14]",
    twinOpacityClass: "opacity-[0.09]",
    filterClass: "saturate-[0.95]",
  },
  blue: {
    opacityClass: "opacity-[0.12]",
    twinOpacityClass: "opacity-[0.08]",
    filterClass: "saturate-[0.95]",
  },
  coral: {
    opacityClass: "opacity-[0.13]",
    twinOpacityClass: "opacity-[0.085]",
    filterClass: "saturate-[0.95]",
  },
  "navy-gold": {
    opacityClass: "opacity-[0.15]",
    twinOpacityClass: "opacity-[0.09]",
    filterClass: "brightness-110 saturate-110",
  },
  "navy-sky": {
    opacityClass: "opacity-[0.15]",
    twinOpacityClass: "opacity-[0.09]",
    filterClass: "brightness-110 saturate-110",
  },
} as const;

const POSITION_CLASSES = {
  "top-right": "-right-20 top-4 sm:-right-16 sm:top-6",
  "top-left": "-left-20 top-4 sm:-left-16 sm:top-6",
  "bottom-right": "-right-20 bottom-2 sm:-right-16 sm:bottom-4",
  "bottom-left": "-left-20 bottom-2 sm:-left-16 sm:bottom-4",
} as const;

const TWIN_POSITION_CLASSES = {
  "top-right": "-left-12 bottom-10",
  "top-left": "-right-12 bottom-10",
  "bottom-right": "-left-12 top-12",
  "bottom-left": "-right-12 top-12",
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
      {/* Primary AR Foundation emblem watermark with scroll-scrubbed parallax float */}
      <div
        className={`heart-backdrop-float absolute h-[300px] w-[300px] sm:h-[390px] sm:w-[390px] ${
          POSITION_CLASSES[position]
        } ${palette.opacityClass} ${
          isLeft ? "heart-float-reverse" : "heart-float-forward"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/ar-foundation-mark.png"
          alt=""
          width={390}
          height={390}
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-contain ${palette.filterClass}`}
        />
      </div>

      {/* Optional smaller companion AR Foundation emblem on the opposite corner */}
      {withTwin && (
        <div
          className={`heart-backdrop-float absolute hidden h-[210px] w-[210px] lg:block ${
            TWIN_POSITION_CLASSES[position]
          } ${palette.twinOpacityClass} ${
            isLeft ? "heart-float-forward" : "heart-float-reverse"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ar-foundation-mark.png"
            alt=""
            width={210}
            height={210}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-contain ${palette.filterClass}`}
          />
        </div>
      )}
    </div>
  );
}
