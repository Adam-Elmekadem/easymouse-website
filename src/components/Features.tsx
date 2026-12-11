"use client";

import { motion } from "motion/react";
import type { MouseEvent, ReactNode } from "react";
import Reveal from "./Reveal";
import { Keyboard, QR, Slides, Touchpad } from "./Icons";

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <motion.div
      data-reveal
      onMouseMove={onMove}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className={`group glass relative overflow-hidden rounded-3xl p-7 ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(420px_circle_at_var(--mx)_var(--my),rgb(111_155_255/0.14),transparent_60%)]" />
      {children}
    </motion.div>
  );
}

function Head({ icon: I, title, text }: { icon: typeof Touchpad; title: string; text: string }) {
  return (
    <>
      <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-blue/25 to-violet/25 text-sky ring-1 ring-white/10">
        <I className="size-5" />
      </span>
      <h3 className="mt-5 text-xl font-medium tracking-tight">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-mist/65">{text}</p>
    </>
  );
}

function TouchpadDemo() {
  return (
    <div className="relative mt-8 h-44 rounded-2xl border border-white/8 bg-night/80">
      <div className="absolute inset-x-0 bottom-0 grid h-12 grid-cols-2 border-t border-white/8 text-[11px] text-mist/40">
        <span className="grid place-items-center border-r border-white/8">Left</span>
        <span className="grid place-items-center">Right</span>
      </div>
      <motion.span
        className="absolute size-9 rounded-full bg-sky/25 ring-1 ring-sky/60 shadow-[0_0_30px_rgb(111_155_255/0.6)]"
        animate={{ left: ["12%", "70%", "45%", "12%"], top: ["14%", "30%", "8%", "14%"] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

function PresentDemo() {
  return (
    <div className="mt-8 flex items-center justify-center gap-4">
      {["Prev", "Next"].map((l, i) => (
        <motion.button
          key={l} type="button" tabIndex={-1}
          whileTap={{ scale: 0.92 }}
          className={`grid size-20 place-items-center rounded-full text-sm ring-1 ring-white/10 ${
            i ? "bg-gradient-to-br from-blue to-violet text-white shadow-[0_0_40px_-6px_rgb(124_77_255/0.8)]" : "bg-white/5 text-mist"
          }`}
        >
          {l}
        </motion.button>
      ))}
    </div>
  );
}

function KeysDemo() {
  const keys = ["Esc", "Alt+Tab", "Ctrl+C", "Ctrl+V", "←", "→", "Space", "F5"];
  return (
    <div className="mt-8 flex flex-wrap gap-2">
      {keys.map((k, i) => (
        <motion.span
          key={k}
          animate={{ backgroundColor: ["rgb(255 255 255 / 0.04)", "rgb(47 107 255 / 0.35)", "rgb(255 255 255 / 0.04)"] }}
          transition={{ duration: 1.2, repeat: Infinity, repeatDelay: keys.length * 0.6 - 1.2, delay: i * 0.6 }}
          className="rounded-lg border border-white/10 px-3 py-2 font-mono text-xs text-mist"
        >
          {k}
        </motion.span>
      ))}
    </div>
  );
}

function QRDemo() {
  return (
    <div className="mt-8 flex items-center gap-5">
      <div className="relative shrink-0 overflow-hidden rounded-2xl ring-1 ring-white/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/qr-download.svg" alt="QR code to the EasyMouse downloads page" className="block size-36" />
        <motion.span
          aria-hidden
          className="absolute inset-x-2 h-0.5 rounded-full bg-violet-soft shadow-[0_0_16px_#a78bfa]"
          animate={{ top: ["8%", "92%", "8%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
      <p className="text-sm leading-relaxed text-mist/60">
        Scan this with your phone to open the downloads page.
        Pairing works the same way, with the code the Windows companion shows.
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <Reveal>
        <p data-reveal className="text-sm font-medium text-blue-soft">Features</p>
        <h2 data-reveal className="mt-3 max-w-2xl text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          Everything your mouse does. <span className="text-mist/50">From across the room.</span>
        </h2>
        <div className="mt-14 grid gap-5 md:grid-cols-5">
          <Card className="md:col-span-3">
            <Head icon={Touchpad} title="Touchpad mode" text="Point with one finger, tap to click, two fingers to scroll or right click. It feels like a laptop trackpad." />
            <TouchpadDemo />
          </Card>
          <Card className="md:col-span-2">
            <Head icon={Slides} title="Presentation mode" text="Big Next and Previous buttons for PowerPoint and Google Slides, plus start and exit full screen." />
            <PresentDemo />
          </Card>
          <Card className="md:col-span-2">
            <Head icon={QR} title="Quick connect" text="Scan the QR code on your PC and you're paired. No IP addresses to type." />
            <QRDemo />
          </Card>
          <Card className="md:col-span-3">
            <Head icon={Keyboard} title="Mini keyboard" text="Type quick text and fire the shortcuts you use most, without walking back to the keyboard." />
            <KeysDemo />
          </Card>
        </div>
      </Reveal>
    </section>
  );
}
