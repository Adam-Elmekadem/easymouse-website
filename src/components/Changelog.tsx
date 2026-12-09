"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import Reveal from "./Reveal";
import StatusPill from "./StatusPill";
import { Android, Chevron, Download, Windows } from "./Icons";
import { useReleases } from "@/lib/useReleases";

export default function Changelog() {
  const { releases } = useReleases();
  const [open, setOpen] = useState<string | undefined>(releases[0]?.version);
  return (
    <section id="changelog" className="relative mx-auto max-w-4xl scroll-mt-20 px-5 py-24">
      <Reveal>
        <p data-reveal className="text-sm font-medium text-blue-soft">Changelog</p>
        <h2 data-reveal className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">All versions</h2>
        <ul className="mt-12 space-y-3">
          {releases.map((r) => {
            const isOpen = open === r.version;
            return (
              <li key={r.version} data-reveal className="glass overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? undefined : r.version)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-4 px-6 py-5 text-left"
                >
                  <span className="font-mono text-lg text-white">v{r.version}</span>
                  <span className="hidden text-mist/60 sm:inline">{r.title}</span>
                  <span className="ml-auto flex items-center gap-4">
                    <StatusPill kind={r.channel} />
                    <time className="hidden text-sm text-mist/50 sm:block" dateTime={r.date}>{r.date}</time>
                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }}><Chevron className="size-4 text-mist/60" /></motion.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="border-t border-white/8 px-6 py-5">
                        <ul className="space-y-2 text-sm text-mist/75">
                          {r.notes.map((n) => (
                            <li key={n} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-violet-soft" />{n}</li>
                          ))}
                        </ul>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {r.builds.map((b) => {
                            const I = b.platform === "android" ? Android : Windows;
                            return b.file ? (
                              <a key={b.platform} href={b.file} download className="inline-flex items-center gap-2 rounded-full border border-blue-soft/30 bg-blue/10 px-3 py-1.5 text-xs text-sky hover:bg-blue/20">
                                <I className="size-3.5" /> {b.label} <Download className="size-3.5" />
                              </a>
                            ) : (
                              <span key={b.platform} className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-mist/50">
                                <I className="size-3.5" /> {b.label} · not published
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
