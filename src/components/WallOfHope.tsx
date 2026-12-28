"use client";

import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { Send } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SITE_CONTENT, type WishNote } from "@/data/siteContent";
import { getDb } from "@/lib/firebase";
import { triggerLogoBurst } from "./LogoBurstLayer";
import { ScrollReveal } from "./ScrollReveal";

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

export function WallOfHope() {
  const [wishes, setWishes] = useState<WishNote[]>([...SITE_CONTENT.initialWishes]);
  const [author, setAuthor] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [tone, setTone] = useState<WishNote["tone"]>("sun");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const db = getDb();
    if (db) {
      const wishesQuery = query(
        collection(db, "wishes"),
        orderBy("createdAt", "desc"),
        limit(24)
      );

      const unsubscribe = onSnapshot(
        wishesQuery,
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

          if (liveWishes.length >= 4) {
            setWishes(liveWishes);
          } else {
            // Keep the wall warm and populated alongside starter wishes
            setWishes([
              ...liveWishes,
              ...SITE_CONTENT.initialWishes.slice(0, 4 - liveWishes.length),
            ]);
          }
        },
        () => {
          // Keep current wishes if Firestore is unreachable or rules aren't deployed yet
        }
      );

      return () => unsubscribe();
    }

    // Fallback: browser localStorage when Firebase env vars aren't configured yet
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishNote[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setWishes(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanMessage = message.trim();
    if (cleanMessage.length < 2) {
      toast.error("Please write a short note of encouragement first.");
      return;
    }

    const cleanAuthor = author.trim() || "A kind neighbor";
    const cleanCity = city.trim() || "Community Friend";

    const db = getDb();
    if (db) {
      setSubmitting(true);
      try {
        await addDoc(collection(db, "wishes"), {
          author: cleanAuthor,
          city: cleanCity,
          message: cleanMessage,
          tone,
          createdAt: serverTimestamp(),
        });
        setAuthor("");
        setCity("");
        setMessage("");
        toast.success("Your note of hope is saved for the whole community.");
      } catch {
        toast.error(
          "Could not save your note right now. Please check your connection and try again."
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Fallback: localStorage persistence when Firebase isn't configured yet
    const nextWish: WishNote = {
      id: `wish-${Date.now()}`,
      author: cleanAuthor,
      city: cleanCity,
      message: cleanMessage,
      tone,
    };

    const updated = [nextWish, ...wishes].slice(0, 12);
    setWishes(updated);
    setAuthor("");
    setCity("");
    setMessage("");

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    toast.success("Your note of hope is now on the wall.");
  };

  return (
    <section
      id="wishes"
      className="scroll-mt-28 bg-[#fffdf7] py-24 sm:py-32"
    >
      <ScrollReveal className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0b1b36]">
              Leave a note of encouragement
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1.0625rem] text-[#455974]">
              Words of warmth matter just as much as supplies. Pin a message for the children, parents, and volunteers of AR Foundation.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-4 rounded-[2rem] bg-white p-6 shadow-[0_22px_50px_-24px_rgba(11,27,54,0.14)] ring-1 ring-[#e6dfd0]"
            >
              <div>
                <label
                  htmlFor="wish-message"
                  className="block text-[0.9375rem] font-bold text-[#0b1b36]"
                >
                  Your message
                </label>
                <textarea
                  id="wish-message"
                  rows={3}
                  minLength={2}
                  maxLength={220}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write something encouraging for a child or caregiver..."
                  className="focus-ring mt-2 w-full rounded-2xl border border-[#d8e5f3] bg-[#f8fbff] px-4 py-3 text-[#0b1b36] placeholder:text-[#455974]/70"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="wish-author"
                    className="block text-[0.9375rem] font-bold text-[#0b1b36]"
                  >
                    Your name
                  </label>
                  <input
                    id="wish-author"
                    type="text"
                    maxLength={40}
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Optional"
                    className="focus-ring mt-1.5 w-full rounded-xl border border-[#d8e5f3] bg-[#f8fbff] px-3.5 py-2.5 text-[#0b1b36] placeholder:text-[#455974]/70"
                  />
                </div>
                <div>
                  <label
                    htmlFor="wish-city"
                    className="block text-[0.9375rem] font-bold text-[#0b1b36]"
                  >
                    City
                  </label>
                  <input
                    id="wish-city"
                    type="text"
                    maxLength={40}
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Optional"
                    className="focus-ring mt-1.5 w-full rounded-xl border border-[#d8e5f3] bg-[#f8fbff] px-3.5 py-2.5 text-[#0b1b36] placeholder:text-[#455974]/70"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div
                  role="radiogroup"
                  aria-label="Note paper color"
                  className="flex items-center gap-2.5"
                >
                  <span className="text-[0.9375rem] font-medium text-[#455974]">
                    Paper
                  </span>
                  {(
                    [
                      { id: "sun", bg: "bg-[#f7b924]", label: "Sunlit yellow" },
                      { id: "blue", bg: "bg-[#3b9eff]", label: "Sky blue" },
                      { id: "coral", bg: "bg-[#f26660]", label: "Warm coral" },
                    ] as const
                  ).map((swatch) => (
                    <button
                      key={swatch.id}
                      type="button"
                      role="radio"
                      aria-checked={tone === swatch.id}
                      aria-label={swatch.label}
                      onClick={() => setTone(swatch.id)}
                      className={`focus-ring h-7 w-7 rounded-full ${swatch.bg} transition-transform duration-150 active:scale-90 ${
                        tone === swatch.id
                          ? "scale-110 ring-2 ring-[#0b1b36] ring-offset-2"
                          : "opacity-75 hover:opacity-100"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  onClick={(e) => {
                    if (message.trim().length >= 2) {
                      triggerLogoBurst(e);
                    }
                  }}
                  className="btn-primary !py-2.5 !px-5 disabled:opacity-65"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {submitting ? "Saving..." : "Post note"}
                </button>
              </div>
            </form>
          </div>

          <div className="grid content-start gap-5 sm:grid-cols-2 lg:col-span-7">
            {wishes.map((wish, idx) => (
              <article
                key={wish.id}
                className={`wish-note-card rounded-[1.75rem] p-6 shadow-[0_14px_32px_-20px_rgba(11,27,54,0.16)] ring-1 ${
                  TONE_SURFACE[wish.tone]
                } ${NOTE_ROTATIONS[idx % NOTE_ROTATIONS.length]}`}
              >
                <p className="text-[1.0625rem] font-medium leading-[1.6] text-[#0b1b36]">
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
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
