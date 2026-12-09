"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import Reveal from "./Reveal";
import { supabase } from "@/lib/supabase";
import { latest as staticLatest } from "@/data/releases";

type Summary = { total: number; average: number; s5: number; s4: number; s3: number; s2: number; s1: number };
type Review = { id: number; stars: number; name: string | null; comment: string | null; version: string | null; created_at: string };

const empty: Summary = { total: 0, average: 0, s5: 0, s4: 0, s3: 0, s2: 0, s1: 0 };
const KEY = "easymouse-rating-client";
const DONE = "easymouse-rated";

function Star({ filled, className = "size-5" }: { filled: number; className?: string }) {
  const id = `g${Math.round(filled * 100)}`;
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <linearGradient id={id}>
          <stop offset={`${filled * 100}%`} stopColor="#8fa8ff" />
          <stop offset={`${filled * 100}%`} stopColor="rgb(255 255 255 / 0.12)" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" />
    </svg>
  );
}

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} filled={Math.max(0, Math.min(1, value - i + 1))} className={className} />)}
    </span>
  );
}

const ago = (d: string) => {
  const s = (Date.now() - new Date(d).getTime()) / 1000;
  if (s < 3600) return `${Math.max(1, Math.round(s / 60))} min ago`;
  if (s < 86400) return `${Math.round(s / 3600)} h ago`;
  return new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
};

export default function Ratings() {
  const [summary, setSummary] = useState<Summary>(empty);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [stars, setStars] = useState(0);
  const [hover, setHover] = useState(0);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const [s, r] = await Promise.all([
      supabase.from("rating_summary").select("*").single(),
      supabase.from("ratings").select("id, stars, name, comment, version, created_at")
        .not("comment", "is", null).order("created_at", { ascending: false }).limit(6),
    ]);
    if (s.data) setSummary(s.data as Summary);
    if (r.data) setReviews(r.data as Review[]);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (localStorage.getItem(DONE)) setState("done");
    load();
  }, [load]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stars) { setMsg("Pick a number of stars first."); return; }
    setState("sending"); setMsg("");
    let client = localStorage.getItem(KEY);
    if (!client) { client = crypto.randomUUID(); localStorage.setItem(KEY, client); }
    const { error } = await supabase.from("ratings").insert({
      stars, client_id: client, version: staticLatest.version,
      name: name.trim().slice(0, 40) || null,
      comment: comment.trim().slice(0, 500) || null,
    });
    if (error && error.code !== "23505") { setState("error"); setMsg("Couldn't send your rating. Please try again."); return; }
    localStorage.setItem(DONE, "1");
    setState("done");
    setMsg(error ? "You've already rated EasyMouse from this browser. Thanks!" : "Thanks for rating EasyMouse!");
    load();
  };

  const rows = [5, 4, 3, 2, 1].map((n) => ({ n, c: summary[`s${n}` as keyof Summary] as number }));
  const shown = hover || stars;

  return (
    <section id="ratings" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <Reveal>
        <p data-reveal className="text-sm font-medium text-blue-soft">Ratings</p>
        <h2 data-reveal className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          What people <em className="italic text-gradient">think of it</em>
        </h2>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal className="glass rounded-3xl p-7">
            <div className="flex items-end gap-4">
              <p className="text-7xl font-light tracking-[-0.04em]">{summary.total ? summary.average.toFixed(1) : "–"}</p>
              <div className="pb-2">
                <Stars value={summary.average} />
                <p className="mt-1 text-sm text-mist/55">{summary.total} {summary.total === 1 ? "rating" : "ratings"}</p>
              </div>
            </div>
            <ul className="mt-7 space-y-2.5">
              {rows.map(({ n, c }) => (
                <li key={n} className="flex items-center gap-3 text-sm text-mist/60">
                  <span className="w-3 text-right">{n}</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/6">
                    <motion.span
                      className="block h-full rounded-full bg-gradient-to-r from-blue to-violet"
                      initial={{ width: 0 }}
                      whileInView={{ width: summary.total ? `${(c / summary.total) * 100}%` : 0 }}
                      viewport={{ once: false }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                  <span className="w-6 text-right tabular-nums">{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <form data-reveal onSubmit={submit} className="glass rounded-3xl p-7">
            <h3 className="text-xl font-medium tracking-tight">Rate EasyMouse {staticLatest.version}</h3>
            <AnimatePresence mode="wait">
              {state === "done" ? (
                <motion.p key="done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-6 text-mist/75">
                  {msg || "You've already rated EasyMouse from this browser. Thanks!"}
                </motion.p>
              ) : (
                <motion.div key="form" exit={{ opacity: 0, y: -8 }}>
                  <div className="mt-5 flex gap-1" role="radiogroup" aria-label="Stars" onMouseLeave={() => setHover(0)}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <motion.button
                        key={i} type="button" role="radio" aria-checked={stars === i} aria-label={`${i} star${i > 1 ? "s" : ""}`}
                        whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                        onMouseEnter={() => setHover(i)} onClick={() => setStars(i)}
                        className="rounded-md p-0.5 focus-visible:outline-2 focus-visible:outline-blue-soft"
                      >
                        <Star filled={i <= shown ? 1 : 0} className="size-8" />
                      </motion.button>
                    ))}
                  </div>
                  <input
                    value={name} onChange={(e) => setName(e.target.value)} maxLength={40} placeholder="Your name (optional)"
                    className="mt-5 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none placeholder:text-mist/35 focus:border-blue-soft/60"
                  />
                  <textarea
                    value={comment} onChange={(e) => setComment(e.target.value)} maxLength={500} rows={3} placeholder="What do you use it for? (optional)"
                    className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none placeholder:text-mist/35 focus:border-blue-soft/60"
                  />
                  <div className="mt-4 flex items-center gap-4">
                    <button
                      type="submit" disabled={state === "sending"}
                      className="rounded-full bg-gradient-to-r from-blue to-violet px-6 py-2.5 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgb(47_107_255/0.9)] transition hover:brightness-110 disabled:opacity-60"
                    >
                      {state === "sending" ? "Sending…" : "Send rating"}
                    </button>
                    {msg && <p className="text-sm text-violet-soft">{msg}</p>}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        {reviews.length > 0 && (
          <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <li key={r.id} data-reveal className="glass rounded-2xl p-6">
                <Stars value={r.stars} className="size-4" />
                <p className="mt-3 text-sm leading-relaxed text-mist/80">{r.comment}</p>
                <p className="mt-4 text-xs text-mist/45">{r.name || "Anonymous"} · {ago(r.created_at)}{r.version ? ` · v${r.version}` : ""}</p>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </section>
  );
}
