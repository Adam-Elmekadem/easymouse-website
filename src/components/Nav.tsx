"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { LogoMark } from "./Icons";

const links = [
  { href: "#features", label: "Features" },
  { href: "#screens", label: "Screens" },
  { href: "#how", label: "How it works" },
  { href: "#builds", label: "Downloads" },
  { href: "#changelog", label: "Changelog" },
  { href: "#ratings", label: "Ratings" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-white/5 bg-ink/70 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="flex items-center gap-2 text-[15px] font-medium tracking-tight">
          <LogoMark className="h-6 w-auto" />
          EasyMouse
        </a>
        <ul className="hidden items-center gap-7 text-[13px] text-mist/80 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-white">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2 text-[13px]">
          <a href="#changelog" className="hidden rounded-full px-3 py-1.5 text-mist/80 hover:text-white sm:block">
            What&apos;s new
          </a>
          <a href="#how" className="glass hidden rounded-full px-4 py-1.5 text-white/90 hover:text-white sm:block">
            Get started
          </a>
          <a
            href="#builds"
            className="rounded-full bg-white px-4 py-1.5 font-medium text-ink shadow-[0_0_30px_-6px_rgb(111_155_255/0.7)] transition hover:bg-sky"
          >
            Download
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
