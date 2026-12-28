"use client";

import {
  addDoc,
  collection,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  startAfter,
  type QueryDocumentSnapshot,
  type Timestamp,
} from "firebase/firestore";
import { Heart, Loader2, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SITE_CONTENT, type WishNote } from "@/data/siteContent";
import { getDb } from "@/lib/firebase";
import { triggerLogoBurst } from "./LogoBurstLayer";
import { ScrollReveal } from "./ScrollReveal";
import { SegmentedTabs } from "./SegmentedTabs";

const STORAGE_KEY = "ar-foundation-wishes-v1";
const LIVE_PAGE_SIZE = 50; // Matches firestore.rules isValidListQuery(50)
const OLDER_PAGE_SIZE = 24;

type FilterTone = "all" | WishNote["tone"];

interface DisplayWish extends WishNote {
  dateLabel?: string;
}

const TONE_SURFACE: Record<WishNote["tone"], string> = {
  sun: "bg-[#fff6d6] ring-[#f7b924]/45",
  blue: "bg-[#e7f3ff] ring-[#0068d6]/25",
  coral: "bg-[#ffeceb] ring-[#e54842]/25",
};

const NOTE_ROTATIONS = [
  "sm:-rotate-[0.8deg]",
  "sm:rotate-[0.7deg]",
  "sm:rotate-[0.5deg]",
  "sm:-rotate-[0.6deg]",
];

function isValidTone(value: unknown): value is WishNote["tone"] {
  return value === "sun" || value === "blue" || value === "coral";
}

function formatWishDate(value: unknown): string | undefined {
  if (!value || typeof value !== "object" || !("toDate" in value)) {
    return undefined;
  }
  try {
    const date = (value as Timestamp).toDate();
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  } catch {
    return undefined;
  }
}

function mapDocToWish(docSnap: QueryDocumentSnapshot): DisplayWish {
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
    dateLabel: formatWishDate(data.createdAt),
  };
}

export function WallOfHopePageView() {
  const [liveWishes, setLiveWishes] = useState<DisplayWish[]>([
    ...SITE_CONTENT.initialWishes,
  ]);
  const [olderWishes, setOlderWishes] = useState<DisplayWish[]>([]);
  const [lastLiveDoc, setLastLiveDoc] =
    useState<QueryDocumentSnapshot | null>(null);
  const [lastOlderDoc, setLastOlderDoc] =
    useState<QueryDocumentSnapshot | null>(null);
  const [hasMore, setHasMore] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [usingFirestore, setUsingFirestore] = useState(false);

  const [filterTone, setFilterTone] = useState<FilterTone>("all");
  const [author, setAuthor] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [tone, setTone] = useState<WishNote["tone"]>("sun");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const db = getDb();
    if (db) {
      setUsingFirestore(true);
      const wishesQuery = query(
        collection(db, "wishes"),
        orderBy("createdAt", "desc"),
        limit(LIVE_PAGE_SIZE)
      );

      const unsubscribe = onSnapshot(
        wishesQuery,
        (snapshot) => {
          const docs = snapshot.docs;
          const mapped = docs.map(mapDocToWish);

          setLastLiveDoc(docs.length > 0 ? docs[docs.length - 1] : null);
          setHasMore(docs.length === LIVE_PAGE_SIZE);

          if (mapped.length >= 4) {
            setLiveWishes(mapped);
          } else {
            setLiveWishes([
              ...mapped,
              ...SITE_CONTENT.initialWishes.slice(0, 4 - mapped.length),
            ]);
          }
        },
        (err) => {
          console.warn("Firestore Wall of Hope listener error:", err.message);
        }
      );

      return () => unsubscribe();
    }

    // Fallback: localStorage when Firebase env vars aren't configured
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as WishNote[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setLiveWishes(parsed);
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleLoadMore = async () => {
    const db = getDb();
    const cursor = lastOlderDoc ?? lastLiveDoc;
    if (!db || !cursor || loadingMore) return;

    setLoadingMore(true);
    try {
      const nextQuery = query(
        collection(db, "wishes"),
        orderBy("createdAt", "desc"),
        startAfter(cursor),
        limit(OLDER_PAGE_SIZE)
      );
      const snap = await getDocs(nextQuery);
      const docs = snap.docs;
      const mapped = docs.map(mapDocToWish);

      setOlderWishes((prev) => {
        const seen = new Set([
          ...liveWishes.map((w) => w.id),
          ...prev.map((w) => w.id),
        ]);
        return [...prev, ...mapped.filter((w) => !seen.has(w.id))];
      });
      setLastOlderDoc(docs.length > 0 ? docs[docs.length - 1] : cursor);
      setHasMore(docs.length === OLDER_PAGE_SIZE);
    } catch {
      toast.error("Could not load earlier notes right now.");
    } finally {
      setLoadingMore(false);
    }
  };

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
        setFilterTone("all");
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

    const nextWish: DisplayWish = {
      id: `wish-${Date.now()}`,
      author: cleanAuthor,
      city: cleanCity,
      message: cleanMessage,
      tone,
    };

    const updated = [nextWish, ...liveWishes].slice(0, 50);
    setLiveWishes(updated);
    setAuthor("");
    setCity("");
    setMessage("");
    setFilterTone("all");

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }

    toast.success("Your note of hope is now on the wall.");
  };

  // Deduplicate live + paginated older notes
  const liveIds = new Set(liveWishes.map((w) => w.id));
  const allWishes = [
    ...liveWishes,
    ...olderWishes.filter((w) => !liveIds.has(w.id)),
  ];
  const visibleWishes =
    filterTone === "all"
      ? allWishes
      : allWishes.filter((w) => w.tone === filterTone);

  return (
    <div>
      {/* Wall of Hope opening header */}
      <section
        className="relative overflow-hidden bg-[#fff9eb] pb-12 pt-[120px] sm:pb-14 sm:pt-[134px]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 14% 20%, rgba(247, 185, 36, 0.28), transparent 46%), radial-gradient(circle at 86% 80%, rgba(229, 72, 66, 0.14), transparent 46%)",
        }}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h1 className="hero-lead font-[family-name:var(--font-display)] text-[clamp(2.4rem,5.2vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-[#0b1b36]">
                Wall of Hope
              </h1>
              <div
                aria-hidden="true"
                className="hero-support mt-4 flex items-center gap-2"
              >
                <span className="h-1.5 w-14 rounded-full bg-[#0068d6]" />
                <span className="h-1.5 w-6 rounded-full bg-[#f7b924]" />
                <span className="h-1.5 w-3 rounded-full bg-[#e54842]" />
              </div>
              <p className="hero-support mt-4 max-w-[56ch] text-[1.0625rem] leading-[1.65] text-[#455974]">
                Read warm encouragement from neighbors around the world, and pin your own note for AR Foundation scholars, families, and volunteers.
              </p>
            </div>

            <div className="hero-support inline-flex items-center gap-2.5 self-start rounded-full bg-white/90 px-4 py-2.5 shadow-sm ring-1 ring-[#f7b924]/45 md:self-end">
              <Heart
                className="h-4 w-4 fill-[#e54842] text-[#e54842]"
                aria-hidden="true"
              />
              <span className="font-[family-name:var(--font-display)] text-[0.9375rem] font-extrabold text-[#0b1b36] tabular-nums">
                {allWishes.length.toLocaleString()}
                {hasMore ? "+" : ""}
              </span>
              <span className="text-[0.9375rem] text-[#455974]">
                notes shared
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Wall Workspace: Sticky Composer (Left) + Full Messages Grid (Right) */}
      <section className="bg-[#fffdf7] py-12 sm:py-20">
        <ScrollReveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            {/* LEFT: Sticky Note Composer */}
            <div className="lg:sticky lg:top-28 lg:col-span-4">
              <form
                onSubmit={handleSubmit}
                className="space-y-4 rounded-[2rem] bg-white p-6 shadow-[0_22px_50px_-24px_rgba(11,27,54,0.14)] ring-1 ring-[#e6dfd0]"
              >
                <div>
                  <h2 className="font-[family-name:var(--font-display)] text-[1.35rem] font-extrabold tracking-[-0.02em] text-[#0b1b36]">
                    Leave a note of encouragement
                  </h2>
                  <p className="mt-1 text-[0.9375rem] text-[#455974]">
                    {usingFirestore
                      ? "Your message appears live for everyone visiting AR Foundation."
                      : "Pin a warm message to the Wall of Hope."}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="wall-message"
                      className="block text-[0.9375rem] font-bold text-[#0b1b36]"
                    >
                      Your message
                    </label>
                    <span className="text-[0.875rem] text-[#455974] tabular-nums">
                      {message.length}/220
                    </span>
                  </div>
                  <textarea
                    id="wall-message"
                    rows={4}
                    minLength={2}
                    maxLength={220}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write something encouraging for a child, scholar, or caregiver..."
                    className="focus-ring mt-2 w-full rounded-2xl border border-[#d8e5f3] bg-[#f8fbff] px-4 py-3 text-[#0b1b36] placeholder:text-[#455974]/70"
                  />
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="wall-author"
                      className="block text-[0.9375rem] font-bold text-[#0b1b36]"
                    >
                      Your name
                    </label>
                    <input
                      id="wall-author"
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
                      htmlFor="wall-city"
                      className="block text-[0.9375rem] font-bold text-[#0b1b36]"
                    >
                      City
                    </label>
                    <input
                      id="wall-city"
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

            {/* RIGHT: Filterable Full Community Wall */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
                <SegmentedTabs
                  ariaLabel="Filter notes by paper color"
                  roleType="tablist"
                  size="sm"
                  value={filterTone}
                  onChange={setFilterTone}
                  options={[
                    { value: "all", label: "All notes" },
                    { value: "sun", label: "Sunlit" },
                    { value: "blue", label: "Sky" },
                    { value: "coral", label: "Coral" },
                  ]}
                />

                <p className="text-[0.9375rem] text-[#455974] tabular-nums">
                  Showing {visibleWishes.length}{" "}
                  {visibleWishes.length === 1 ? "message" : "messages"}
                </p>
              </div>

              {visibleWishes.length === 0 ? (
                <div className="rounded-[2rem] bg-white p-10 text-center ring-1 ring-[#e6dfd0]">
                  <p className="font-[family-name:var(--font-display)] text-[1.125rem] font-bold text-[#0b1b36]">
                    No notes on this paper color yet
                  </p>
                  <p className="mt-2 text-[0.9375rem] text-[#455974]">
                    Be the first to pin one using the composer on the left.
                  </p>
                </div>
              ) : (
                <div
                  key={filterTone}
                  className="stage-swap grid content-start gap-5 sm:grid-cols-2"
                >
                  {visibleWishes.map((wish, idx) => (
                    <article
                      key={wish.id}
                      className={`wish-note-card flex flex-col justify-between rounded-[1.75rem] p-6 shadow-[0_14px_32px_-20px_rgba(11,27,54,0.16)] ring-1 ${
                        TONE_SURFACE[wish.tone]
                      } ${NOTE_ROTATIONS[idx % NOTE_ROTATIONS.length]}`}
                    >
                      <p className="text-[1.0625rem] font-medium leading-[1.6] text-[#0b1b36]">
                        &ldquo;{wish.message}&rdquo;
                      </p>
                      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2 text-[0.9375rem]">
                        <p className="font-bold text-[#0b1b36]">
                          {wish.author}
                          <span className="font-normal text-[#455974]">
                            {" "}
                            · {wish.city}
                          </span>
                        </p>
                        {wish.dateLabel && (
                          <span className="text-[0.875rem] text-[#455974]">
                            {wish.dateLabel}
                          </span>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {hasMore && filterTone === "all" && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    disabled={loadingMore}
                    onClick={handleLoadMore}
                    className="focus-ring inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-[family-name:var(--font-display)] text-[0.9375rem] font-bold text-[#0068d6] shadow-sm ring-1 ring-[#d8e5f3] transition-[background-color,color,transform] duration-150 hover:bg-[#0068d6] hover:text-white active:scale-[0.97] disabled:opacity-65"
                  >
                    {loadingMore && (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    )}
                    <span>
                      {loadingMore ? "Loading earlier notes..." : "Load earlier notes"}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
