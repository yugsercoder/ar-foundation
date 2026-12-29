"use client";

import Image from "next/image";
import {
  doc,
  onSnapshot,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";
import { Heart } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SITE_CONTENT, type PillarId } from "@/data/siteContent";
import { getDb, isFirebaseConfigured } from "@/lib/firebase";
import { GiveWithHeartButton } from "./GiveWithHeartButton";
import { triggerLogoBurst } from "./LogoBurstLayer";
import { ScrollReveal } from "./ScrollReveal";
import { SegmentedTabs } from "./SegmentedTabs";

interface WarmthHeartBloom {
  id: number;
  x: number;
  y: number;
  size: number;
  driftPx: number;
  tiltDeg: number;
}

interface HeroKindnessStageProps {
  onOpenPledge: () => void;
}

const DEFAULT_WARMTH = 128;
const WARMTH_STORAGE_KEY = "ar-foundation-warmth-v1";

export function HeroKindnessStage({ onOpenPledge }: HeroKindnessStageProps) {
  const [selectedId, setSelectedId] = useState<PillarId>("nourish");
  const [hearts, setHearts] = useState<WarmthHeartBloom[]>([]);
  const [serverCount, setServerCount] = useState(DEFAULT_WARMTH);
  const [pendingCount, setPendingCount] = useState(0);
  const queueRef = useRef<Promise<void>>(Promise.resolve());

  const warmthCount = serverCount + pendingCount;

  const activePillar =
    SITE_CONTENT.pillars.find((p) => p.id === selectedId) ??
    SITE_CONTENT.pillars[0];

  // Hydrate immediately from local cache (prevents stale 128 flash), then sync live from Firestore
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(WARMTH_STORAGE_KEY);
      if (saved) {
        const parsed = Number.parseInt(saved, 10);
        if (Number.isFinite(parsed) && parsed >= DEFAULT_WARMTH) {
          setServerCount(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }

    const db = getDb();
    if (!db) return;

    const statsRef = doc(db, "siteStats", "community");
    const unsubscribe = onSnapshot(
      statsRef,
      (snap) => {
        if (snap.exists()) {
          const val = snap.data().warmthRipples;
          if (typeof val === "number" && Number.isFinite(val)) {
            setServerCount(val);
            try {
              window.localStorage.setItem(WARMTH_STORAGE_KEY, String(val));
            } catch {
              // Ignore storage quota errors
            }
          }
        }
      },
      (err) => {
        console.warn("Firestore warmth counter listener error:", err.message);
      }
    );
    return () => unsubscribe();
  }, []);

  const recordWarmthHeart = useCallback(() => {
    const db = getDb();
    if (!db || !isFirebaseConfigured) {
      setServerCount((prev) => {
        const next = prev + 1;
        try {
          window.localStorage.setItem(WARMTH_STORAGE_KEY, String(next));
        } catch {
          // Ignore storage quota errors
        }
        return next;
      });
      return;
    }

    // Add to pending immediately so displayed total (serverCount + pendingCount) never jumps back
    setPendingCount((prev) => prev + 1);

    const statsRef = doc(db, "siteStats", "community");
    // Serialize writes one-by-one so rapid presses never collide or overwrite each other
    queueRef.current = queueRef.current.then(async () => {
      try {
        const nextVal = await runTransaction(db, async (tx) => {
          const snap = await tx.get(statsRef);
          if (!snap.exists()) {
            const created = DEFAULT_WARMTH + 1;
            tx.set(statsRef, {
              warmthRipples: created,
              updatedAt: serverTimestamp(),
            });
            return created;
          }
          const current =
            typeof snap.data().warmthRipples === "number"
              ? snap.data().warmthRipples
              : DEFAULT_WARMTH;
          const updated = current + 1;
          tx.update(statsRef, {
            warmthRipples: updated,
            updatedAt: serverTimestamp(),
          });
          return updated;
        });

        setServerCount((prev) => {
          const resolved = Math.max(prev, nextVal);
          try {
            window.localStorage.setItem(WARMTH_STORAGE_KEY, String(resolved));
          } catch {
            // Ignore storage quota errors
          }
          return resolved;
        });
      } catch (err) {
        console.warn(
          "Firestore warmth counter write failed:",
          err instanceof Error ? err.message : err
        );
      } finally {
        setPendingCount((prev) => Math.max(0, prev - 1));
      }
    });
  }, []);

  // Respond on pointer-down (0ms latency) to bloom an AR Foundation warmth heart
  const handleStagePress = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      const target = event.target as HTMLElement;
      if (target.closest("button, a")) return;

      const rect = event.currentTarget.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      const id = Date.now() + Math.random();

      const bloom: WarmthHeartBloom = {
        id,
        x,
        y,
        size: 38 + Math.round(Math.random() * 12),
        driftPx: Math.round((Math.random() - 0.5) * 32),
        tiltDeg: Math.round((Math.random() - 0.5) * 22),
      };

      setHearts((prev) => [...prev.slice(-10), bloom]);
      recordWarmthHeart();

      window.setTimeout(() => {
        setHearts((prev) => prev.filter((item) => item.id !== id));
      }, 980);
    },
    [recordWarmthHeart]
  );

  return (
    <section
      className="relative overflow-clip py-24 sm:py-32"
      style={{
        background:
          "radial-gradient(circle at 12% 18%, rgba(247, 185, 36, 0.28), transparent 46%), radial-gradient(circle at 88% 82%, rgba(229, 72, 66, 0.12), transparent 48%), #fff9eb",
      }}
    >
      {/* Large subtle hand-sketched AR heart background motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 520"
        className="pointer-events-none absolute -right-24 top-8 h-[420px] w-[520px] opacity-[0.14]"
        fill="none"
      >
        <path
          d="M400 470C270 375 130 295 130 185C130 112 188 60 258 60C320 60 368 100 400 156C432 100 480 60 542 60C612 60 670 112 670 185C670 295 530 375 400 470Z"
          stroke="#f59e0b"
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="34 22"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(2.1rem,4.2vw,3.35rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0b1b36]">
                {SITE_CONTENT.tagline}
              </h2>
              <p className="mt-4 max-w-[56ch] text-[1.0625rem] leading-[1.65] text-[#455974]">
                {SITE_CONTENT.heroSubtitle}
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <GiveWithHeartButton onClick={onOpenPledge} size="lg" />
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive Warmth Heart Stage */}
        <div className="scroll-driven-card mt-12">
        <div
          data-no-click-spark="true"
          onPointerDown={handleStagePress}
          onMouseDown={(e) => {
            if (e.detail > 1) e.preventDefault();
          }}
          className="relative cursor-pointer select-none overflow-hidden rounded-[2.25rem] bg-white p-4 shadow-[0_30px_70px_-28px_rgba(11,27,54,0.18)] ring-1 ring-[#f7b924]/30 sm:p-7"
        >
          {/* Floating AR Foundation warmth hearts spawned directly at press coordinates */}
          {hearts.map((heart) => (
            <span
              key={heart.id}
              aria-hidden="true"
              className="warmth-heart-bloom pointer-events-none absolute z-30 flex items-center justify-center"
              style={
                {
                  left: `${heart.x}%`,
                  top: `${heart.y}%`,
                  width: `${heart.size}px`,
                  height: `${heart.size}px`,
                  "--heart-drift": `${heart.driftPx}px`,
                  "--heart-tilt": `${heart.tiltDeg}deg`,
                } as React.CSSProperties
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/ar-foundation-mark.png"
                alt=""
                width={heart.size}
                height={heart.size}
                className="h-full w-full object-contain drop-shadow-[0_8px_16px_rgba(247,185,36,0.45)]"
              />
            </span>
          ))}

          <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 pb-5">
            <SegmentedTabs
              ariaLabel="Preview AR Foundation care areas"
              roleType="tablist"
              value={selectedId}
              onChange={setSelectedId}
              options={SITE_CONTENT.pillars.map((pillar) => ({
                value: pillar.id,
                label: pillar.title,
              }))}
            />

            <button
              type="button"
              onClick={(e) => {
                triggerLogoBurst(e);
                recordWarmthHeart();
              }}
              className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#fff3c4] px-4 py-2 text-[0.9375rem] font-semibold text-[#0b1b36] transition-[transform,background-color] duration-150 hover:bg-[#fde68a] active:scale-[0.97]"
              aria-label="Send a warmth heart"
            >
              <Heart
                className="h-4 w-4 shrink-0 fill-[#e54842] text-[#e54842]"
                aria-hidden="true"
              />
              <span className="tabular-nums font-bold">
                {warmthCount.toLocaleString()}
              </span>
              <span className="font-normal text-[#455974]">
                warmth hearts{" "}
                <span className="hidden sm:inline">(tap anywhere)</span>
              </span>
            </button>
          </div>

          <div
            key={activePillar.id}
            className="stage-swap relative z-20 grid items-stretch gap-6 lg:grid-cols-12"
          >
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[1.5rem] bg-[#dfecf8] lg:col-span-7">
              <Image
                src={activePillar.image}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="scale-110 object-cover opacity-28 blur-xl"
              />
              <Image
                src={activePillar.image}
                alt={activePillar.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority={activePillar.id === "nourish"}
                className="object-contain p-2 sm:p-3"
              />
            </div>

            <div className="flex flex-col justify-between rounded-[1.5rem] bg-[#f8fbff] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl font-[family-name:var(--font-display)] text-[1rem] font-extrabold text-white ${
                      activePillar.letter === "A"
                        ? "bg-[#0068d6]"
                        : "bg-[#e54842]"
                    }`}
                  >
                    {activePillar.letter}
                  </span>
                  <h3 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-none tracking-[-0.025em] text-[#0b1b36]">
                    {activePillar.title}
                  </h3>
                </div>

                <p className="mt-4 text-[1.0625rem] text-[#455974]">
                  {activePillar.summary}
                </p>
              </div>

              <blockquote className="mt-6 rounded-2xl bg-white p-5 shadow-[0_8px_24px_-16px_rgba(11,27,54,0.16)] ring-1 ring-[#d8e5f3]/70">
                <p className="text-[0.9375rem] font-medium italic leading-relaxed text-[#0b1b36]">
                  &ldquo;{activePillar.quote}&rdquo;
                </p>
                <footer className="mt-2.5 text-[0.9375rem] text-[#455974]">
                  {activePillar.quoteAuthor}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
