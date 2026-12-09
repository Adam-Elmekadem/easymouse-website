"use client";

import { motion, type Variants } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import Starfield from "./Starfield";
import { Arrow, Cursor, Keyboard, Mic, Plus, QR, Send, Slides, Touchpad, Shield } from "./Icons";
import { latest } from "@/data/releases";

gsap.registerPlugin(ScrollTrigger);

const ease = [0.22, 1, 0.36, 1] as const;
const up: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  show: (i: number) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease, delay: 0.15 + i * 0.1 } }),
};

const phrases = [
  "Scan the QR code on your PC to connect…",
  "Swipe to move the cursor, tap to click…",
  "Two fingers to scroll, press Next for the next slide…",
  "Type “Alt+Tab” from your pocket…",
];

function useTyping() {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, j = 0, del = false;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const p = phrases[i];
      j += del ? -1 : 1;
      setText(p.slice(0, j));
      let wait = del ? 22 : 45;
      if (!del && j === p.length) { del = true; wait = 1800; }
      else if (del && j === 0) { del = false; i = (i + 1) % phrases.length; wait = 350; }
      t = setTimeout(tick, wait);
    };
    t = setTimeout(tick, 900);
    return () => clearTimeout(t);
  }, []);
  return text;
}

function FloatingTag({ label, className, delay, flip }: { label: string; className: string; delay: number; flip?: boolean }) {
  return (
    <motion.div
      className={`pointer-events-none absolute hidden items-center gap-1 lg:flex ${className} ${flip ? "flex-row-reverse" : ""}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -10, 0], x: [0, 6, 0] }}
      transition={{ opacity: { delay, duration: 0.6 }, scale: { delay, duration: 0.6 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay }, x: { duration: 7, repeat: Infinity, ease: "easeInOut", delay } }}
    >
      <Cursor className={`size-4 text-sky ${flip ? "-scale-x-100" : ""}`} />
      <span className="rounded-md border border-sky/30 bg-navy-2/70 px-2 py-0.5 text-[11px] text-sky backdrop-blur">{label}</span>
    </motion.div>
  );
}

const chips = [
  { icon: Touchpad, label: "Touchpad" },
  { icon: Slides, label: "Present" },
  { icon: Keyboard, label: "Keyboard" },
  { icon: QR, label: "QR connect" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const typed = useTyping();

  useGSAP(
    () => {
      gsap.to(".hero-glow", {
        yPercent: 18, opacity: 0.55, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-content", {
        y: -60, opacity: 0.2, ease: "none",
        scrollTrigger: { trigger: root.current, start: "30% top", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  return (
    <section id="top" ref={root} className="relative overflow-hidden pt-32 pb-24 sm:pt-40">
      {/* Glow band */}
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[900px]">
        <div className="absolute left-1/2 top-[-60px] h-[720px] w-[1600px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse_at_center,#2f6bff_0%,#1d3fd6_28%,#13207a_52%,transparent_72%)] opacity-90 blur-2xl" />
        <div className="absolute left-[12%] top-[60px] h-[420px] w-[620px] rounded-[50%] bg-[radial-gradient(ellipse_at_center,#7c4dff_0%,transparent_65%)] opacity-50 blur-3xl" />
        <div className="absolute right-[8%] top-[120px] h-[380px] w-[560px] rounded-[50%] bg-[radial-gradient(ellipse_at_center,#5b3fe0_0%,transparent_65%)] opacity-40 blur-3xl" />
        <div className="absolute left-1/2 top-[560px] h-[700px] w-[2400px] -translate-x-1/2 rounded-[50%] border-t border-sky/40 bg-ink shadow-[0_-40px_120px_-20px_rgb(111_155_255/0.55)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      </div>
      <div className="absolute inset-x-0 top-0 h-[560px]"><Starfield /></div>

      <FloatingTag label="next slide →" className="left-[16%] top-[300px]" delay={1.2} flip />
      <FloatingTag label="two-finger scroll" className="right-[14%] top-[330px]" delay={1.5} />

      <div className="hero-content relative mx-auto max-w-4xl px-5 text-center">
        <motion.a
          href="#changelog" variants={up} initial="hidden" animate="show" custom={0}
          className="glass inline-flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-[12px] text-mist hover:text-white"
        >
          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-ink">New</span>
          EasyMouse {latest.version} is here
          <Arrow className="size-3.5" />
        </motion.a>

        <motion.h1 variants={up} initial="hidden" animate="show" custom={1}
          className="mt-7 text-5xl font-medium leading-[1.02] tracking-[-0.035em] sm:text-7xl">
          Your phone,
          <br />
          <em className="font-normal italic text-gradient">now a wireless mouse</em>
        </motion.h1>

        <motion.p variants={up} initial="hidden" animate="show" custom={2}
          className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-mist/80 sm:text-base">
          A touchpad, a presentation remote and a mini keyboard in your pocket.
          Scan once, then control your PC from anywhere in the room.
        </motion.p>

        {/* Glass command card */}
        <motion.div variants={up} initial="hidden" animate="show" custom={3}
          className="glass mx-auto mt-10 max-w-2xl rounded-2xl p-2.5 text-left">
          <div className="flex h-12 items-center px-3 text-[14px] text-mist/70">
            <span className="mr-0.5 h-5 w-px animate-pulse bg-sky" />
            <span className="truncate">{typed}</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto px-1 pb-1">
            <span className="grid size-8 shrink-0 place-items-center rounded-full text-mist/70"><Plus className="size-4" /></span>
            {chips.map(({ icon: I, label }) => (
              <span key={label} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/8 bg-white/5 px-2.5 py-1.5 text-[12px] text-mist">
                <I className="size-3.5 text-blue-soft" /> {label}
              </span>
            ))}
            <span className="ml-auto hidden shrink-0 items-center gap-1 text-[12px] text-mist/70 sm:inline-flex">
              <Shield className="size-3.5 text-violet-soft" /> Local &amp; encrypted
            </span>
            <span className="hidden size-8 shrink-0 place-items-center text-mist/70 sm:grid"><Mic className="size-4" /></span>
            <a href="#builds" aria-label="Go to downloads"
              className="grid size-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-blue to-violet text-white shadow-[0_0_24px_-4px_rgb(47_107_255/0.9)] transition hover:scale-105">
              <Send className="size-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
