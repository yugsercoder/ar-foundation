"use client";

import { Send } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { SITE_CONTENT, type WishNote } from "@/data/siteContent";
import { triggerLogoBurst } from "./LogoBurstLayer";

const STORAGE_KEY = "ar-foundation-wishes-v1";

const TONE_SURFACE: Record<WishNote["tone"], string> = {
  sun: "bg-[#fffbeb] border-[#f5b82e]/35",
  blue: "bg-[#eef5fc] border-[#0b7be6]/20",
  coral: "bg-[#fff3f2] border-[#e54842]/20",
};

export function WallOfHope() {
  const [wishes, setWishes] = useState<WishNote[]>([...SITE_CONTENT.initialWishes]);
  const [author, setAuthor] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [tone, setTone] = useState<WishNote["tone"]>("sun");

  useEffect(() => {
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanMessage = message.trim();
    if (!cleanMessage) {
      toast.error("Please write a short note of encouragement first.");
      return;
    }

    const nextWish: WishNote = {
      id: `wish-${Date.now()}`,
      author: author.trim() || "A kind neighbor",
      city: city.trim() || "Community Friend",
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
      className="scroll-mt-24 border-t border-[#dde8f3] bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-[family-name:var(--font-display)] text-[var(--text-heading)] font-bold leading-[1.15] tracking-[-0.025em] text-[#0f1d36]">
              Leave a note of encouragement
            </h2>
            <p className="mt-4 max-w-[46ch] text-[1.0625rem] text-[#4b5e78]">
              Words of warmth matter just as much as supplies. Pin a message for the children, parents, and volunteers of AR Foundation.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-4 rounded-3xl border border-[#dde8f3] bg-[#f8fbff] p-6"
            >
              <div>
                <label
                  htmlFor="wish-message"
                  className="block text-[0.9375rem] font-semibold text-[#0f1d36]"
                >
                  Your message
                </label>
                <textarea
                  id="wish-message"
                  rows={3}
                  maxLength={220}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write something encouraging for a child or caregiver..."
                  className="focus-ring mt-2 w-full rounded-2xl border border-[#dde8f3] bg-white px-4 py-3 text-[#0f1d36] placeholder:text-[#4b5e78]/70"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="wish-author"
                    className="block text-[0.9375rem] font-semibold text-[#0f1d36]"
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
                    className="focus-ring mt-1.5 w-full rounded-xl border border-[#dde8f3] bg-white px-3.5 py-2.5 text-[#0f1d36] placeholder:text-[#4b5e78]/70"
                  />
                </div>
                <div>
                  <label
                    htmlFor="wish-city"
                    className="block text-[0.9375rem] font-semibold text-[#0f1d36]"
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
                    className="focus-ring mt-1.5 w-full rounded-xl border border-[#dde8f3] bg-white px-3.5 py-2.5 text-[#0f1d36] placeholder:text-[#4b5e78]/70"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div
                  role="radiogroup"
                  aria-label="Note paper color"
                  className="flex items-center gap-2"
                >
                  <span className="text-[0.9375rem] text-[#4b5e78]">Color</span>
                  {(
                    [
                      { id: "sun", bg: "bg-[#fcd34d]", label: "Sunlit yellow" },
                      { id: "blue", bg: "bg-[#60a5fa]", label: "Sky blue" },
                      { id: "coral", bg: "bg-[#f87171]", label: "Warm coral" },
                    ] as const
                  ).map((swatch) => (
                    <button
                      key={swatch.id}
                      type="button"
                      role="radio"
                      aria-checked={tone === swatch.id}
                      aria-label={swatch.label}
                      onClick={() => setTone(swatch.id)}
                      className={`focus-ring h-7 w-7 rounded-full ${swatch.bg} transition-transform duration-150 ${
                        tone === swatch.id
                          ? "scale-110 ring-2 ring-[#0f1d36] ring-offset-2"
                          : "opacity-75 hover:opacity-100"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  onClick={(e) => {
                    if (message.trim()) {
                      triggerLogoBurst(e);
                    }
                  }}
                  className="btn-primary !py-2.5 !px-5"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Post note
                </button>
              </div>
            </form>
          </div>

          <div className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-7">
            {wishes.map((wish) => (
              <article
                key={wish.id}
                className={`rounded-3xl border p-6 ${TONE_SURFACE[wish.tone]}`}
              >
                <p className="text-[1.0625rem] leading-[1.6] text-[#0f1d36]">
                  &ldquo;{wish.message}&rdquo;
                </p>
                <p className="mt-4 text-[0.9375rem] font-semibold text-[#0f1d36]">
                  {wish.author}
                  <span className="font-normal text-[#4b5e78]">
                    {" "}
                    · {wish.city}
                  </span>
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
