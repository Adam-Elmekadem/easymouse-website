"use client";

import { motion } from "motion/react";
import Reveal from "./Reveal";
import StatusPill from "./StatusPill";
import { Android, Download, Windows } from "./Icons";
import type { Build } from "@/data/releases";
import { useReleases } from "@/lib/useReleases";

const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

function BuildCard({ b, version, date }: { b: Build; version: string; date: string }) {
  const I = b.platform === "android" ? Android : Windows;
  const ready = Boolean(b.file);
  return (
    <motion.article
      data-reveal
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="glass relative overflow-hidden rounded-3xl p-7"
    >
      <div aria-hidden className={`absolute -right-20 -top-20 size-64 rounded-full blur-3xl ${b.platform === "android" ? "bg-blue/30" : "bg-violet/30"}`} />
      <div className="relative flex items-start justify-between">
        <span className="grid size-14 place-items-center rounded-2xl bg-white/5 text-sky ring-1 ring-white/10">
          <I className="size-7" />
        </span>
        <StatusPill kind={ready ? "stable" : "soon"} />
      </div>
      <h3 className="relative mt-6 text-2xl font-medium tracking-tight">{b.label}</h3>
      <p className="relative mt-1 text-sm text-mist/60">{b.requirement}</p>

      <dl className="relative mt-6 grid grid-cols-3 gap-3 border-t border-white/8 pt-5 text-sm">
        <div><dt className="text-xs text-mist/45">Version</dt><dd className="mt-1 font-mono text-white">v{version}</dd></div>
        <div><dt className="text-xs text-mist/45">Released</dt><dd className="mt-1 text-white">{fmt(date)}</dd></div>
        <div><dt className="text-xs text-mist/45">Size</dt><dd className="mt-1 text-white">{b.size ?? "—"}</dd></div>
      </dl>

      {ready ? (
        <a
          href={b.file!}
          download
          target={b.file!.startsWith("http") ? "_blank" : undefined}
          rel="noopener"
          className="relative mt-7 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue to-violet py-3 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgb(47_107_255/0.9)] transition hover:brightness-110"
        >
          <Download className="size-4" /> Download {b.platform === "android" ? ".apk" : ".exe"}
        </a>
      ) : (
        <span className="relative mt-7 flex cursor-not-allowed items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-3 text-sm text-mist/60">
          Build in progress
        </span>
      )}
      {b.sha256 && <p className="relative mt-3 truncate font-mono text-[10px] text-mist/40">SHA-256 {b.sha256}</p>}
    </motion.article>
  );
}

export default function Builds() {
  const { latest } = useReleases();
  return (
    <section id="builds" className="relative scroll-mt-20 overflow-x-clip py-24">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 h-[480px] w-[900px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,#1d3fd6_0%,transparent_65%)] opacity-35 blur-3xl" />
      <Reveal className="relative mx-auto max-w-6xl px-5">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p data-reveal className="text-sm font-medium text-blue-soft">Downloads</p>
            <h2 data-reveal className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              Production builds, <em className="italic text-gradient">v{latest.version}</em>
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-mist/65">
            You need both: the app on your phone and the companion on your PC. Install the same version on each.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {latest.builds.map((b) => (
            <BuildCard key={b.platform} b={b} version={latest.version} date={latest.date} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
