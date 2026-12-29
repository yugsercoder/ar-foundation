"use client";

import {
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
} from "firebase/firestore";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { SITE_CONTENT, type WishNote } from "@/data/siteContent";
import { getDb } from "@/lib/firebase";
import { InteractiveButton } from "./InteractiveButton";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeartBackdrop } from "./SectionHeartBackdrop";

interface WallOfHopeProps {
  onOpenWallPage: () => void;
}

const STORAGE_KEY = "ar-foundation-wishes-v1";

const TONE_SURFACE: Record<WishNote["tone"], string> = {
  sun: "bg-[#fff6d6] ring-[#f7b924]/45",
  blue: "bg-[#e7f3ff] ring-[#0068d6]/25",
  coral: "bg-[#ffeceb] ring-[#e54842]/25",
};

const NOTE_ROTATIONS = [
  "sm:-rotate-[0.9deg]",
  "sm:rotate-[0.8deg]",
  "sm:rotate-[0.6deg]",
  "sm:-rotate-[0.7deg]",
];

function isValidTone(value: unknown): value is WishNote["tone"] {
  return value === "sun" || value === "blue" || value === "coral";
}

export function WallOfHope({ onOpenWallPage }: WallOfHopeProps) {
  const [wishes, setWishes] = useState<WishNote[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let loadedFromCache = false;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishNote[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed.slice(0, 4));
          loadedFromCache = true;
          setHydrated(true);
        }
      }
    } catch {
      // Ignore storage access errors
    }

    const db = getDb();
    if (!db) {
      if (!loadedFromCache) {
        setWishes([...SITE_CONTENT.initialWishes]);
      }
      setHydrated(true);
      return;
    }

    const previewQuery = query(
      collection(db, "wishes"),
      orderBy("createdAt", "desc"),
      limit(4)
    );

    const unsubscribe = onSnapshot(
      previewQuery,
      (snapshot) => {
        const liveWishes: WishNote[] = snapshot.docs.map((docSnap) => {
          const data = docSnap.data();
          return {
            id: docSnap.id,
            author:
              typeof data.author === "string" && data.author.trim()
                ? data.author
                : "A kind neighbor",
            city:
              typeof data.city === "string" && data.city.trim()
                ? data.city
                : "Community Friend",
            message: typeof data.message === "string" ? data.message : "",
            tone: isValidTone(data.tone) ? data.tone : "sun",
          };
        });

        setWishes(
          liveWishes.length > 0 ? liveWishes : [...SITE_CONTENT.initialWishes]
        );
        setHydrated(true);
      },
      () => {
        if (!loadedFromCache) {
          setWishes([...SITE_CONTENT.initialWishes]);
        }
        setHydrated(true);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <section
      id="wishes"
      className="relative scroll-mt-28 overflow-clip bg-[#fffdf7] py-24 sm:py-32"
    >
      <SectionHeartBackdrop tone="coral" position="top-left" withTwin />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1b36]">
                Notes of encouragement from our community
              </h2>
              <p className="mt-4 max-w-[54ch] text-[1.0625rem] text-[#455974]">
                Words of warmth matter just as much as supplies. Visit the full Wall of Hope to read more community notes or pin your own message.
              </p>
            </div>

            <InteractiveButton
              variant="primary"
              onClick={onOpenWallPage}
              className="self-start sm:self-end"
            >
              <span>Open Wall of Hope</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </InteractiveButton>
          </div>
        </ScrollReveal>

        {!hydrated ? (
          <div
            aria-busy="true"
            className="mt-12 grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[0, 1, 2, 3].map((slot) => (
              <div
                key={slot}
                className="h-44 rounded-[1.75rem] bg-[#f4efe4]/70 ring-1 ring-[#e6dfd0]"
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {wishes.slice(0, 4).map((wish, idx) => (
              <div key={wish.id} className="scroll-driven-card flex">
                <article
                  className={`interactive-card wish-note-card flex w-full flex-col justify-between rounded-[1.75rem] p-6 shadow-[0_14px_32px_-20px_rgba(11,27,54,0.16)] ring-1 ${
                    TONE_SURFACE[wish.tone]
                  } ${NOTE_ROTATIONS[idx % NOTE_ROTATIONS.length]}`}
                >
                  <p className="text-[1rem] font-medium leading-[1.6] text-[#0b1b36]">
                    &ldquo;{wish.message}&rdquo;
                  </p>
                  <p className="mt-5 text-[0.9375rem] font-bold text-[#0b1b36]">
                    {wish.author}
                    <span className="font-normal text-[#455974]">
                      {" "}
                      · {wish.city}
                    </span>
                  </p>
                </article>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
