"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { CloudOff, Hash, QR } from "./Icons";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: QR, value: 1, suffix: " scan", label: "to pair your phone with your PC" },
  { icon: Hash, value: 6, suffix: " digits", label: "to type instead, if your camera can't scan" },
  { icon: CloudOff, value: 0, suffix: " servers", label: "in between: it stays on your Wi-Fi, encrypted" },
]

export default function Stats() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end, duration: 1.6, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); },
        });
      });
      gsap.from(".stat-col", {
        y: 50, opacity: 0, stagger: 0.12, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
      gsap.from(".stat-title", {
        y: 40, opacity: 0, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative mx-auto grid max-w-6xl gap-14 px-5 py-28 lg:grid-cols-[1.1fr_1.5fr]">
      <h2 className="stat-title text-4xl font-medium leading-[1.08] tracking-[-0.03em] sm:text-5xl">
        The wireless remote
        <br />
        <em className="italic text-gradient">built for presenters</em>
        <br />
        and everyday desks
      </h2>
      <div className="grid gap-10 sm:grid-cols-3 sm:gap-0">
        {stats.map(({ icon: I, value, suffix, label }) => (
          <div key={label} className="stat-col sm:border-l sm:border-white/8 sm:px-7">
            <span className="grid size-8 place-items-center rounded-full bg-blue/15 text-blue-soft ring-1 ring-blue/30">
              <I className="size-4" />
            </span>
            <p className="mt-10 text-5xl font-light tracking-[-0.04em] text-white sm:text-6xl">
              <span data-count={value}>0</span>
              <span className="text-3xl text-mist/70">{suffix}</span>
            </p>
            <p className="mt-3 text-sm text-mist/60">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
