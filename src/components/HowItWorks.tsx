"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { n: "01", title: "Install the Windows companion", text: "Run EasyMouse on your PC. It sits quietly in the tray and shows a QR code when you want to pair." },
  { n: "02", title: "Install the app on your phone", text: "Download the Android build below. Keep your phone and PC on the same Wi-Fi." },
  { n: "03", title: "Scan and you're in control", text: "Scan the code once. Your phone is now a touchpad, a slide clicker and a keyboard." },
];

export default function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.fromTo(".how-line", { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: ".how-list", start: "top 70%", end: "bottom 60%", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".how-step").forEach((el) => {
        gsap.fromTo(el, { opacity: 0.25, x: 30 }, {
          opacity: 1, x: 0, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 80%", end: "top 55%", scrub: true },
        });
        gsap.fromTo(el.querySelector(".how-dot"), { scale: 0.4, backgroundColor: "#12205e" }, {
          scale: 1, backgroundColor: "#6f9bff",
          scrollTrigger: { trigger: el, start: "top 70%", end: "top 55%", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="how" ref={ref} className="relative mx-auto grid max-w-6xl scroll-mt-20 gap-14 overflow-x-clip px-5 py-24 lg:grid-cols-2">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <p className="text-sm font-medium text-blue-soft">How it works</p>
        <h2 className="mt-3 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          Up and running in <em className="italic text-gradient">under a minute</em>
        </h2>
        <p className="mt-5 max-w-md text-mist/65">
          EasyMouse talks to your PC over your local network. Nothing leaves the room, and pairing is protected by a certificate.
        </p>
      </div>
      <ol className="how-list relative space-y-14 pl-10">
        <span aria-hidden className="absolute left-[11px] top-2 bottom-2 w-px bg-white/8" />
        <span aria-hidden className="how-line absolute left-[11px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-blue-soft to-violet-soft" />
        {steps.map((s) => (
          <li key={s.n} className="how-step relative">
            <span className="how-dot absolute -left-10 top-1.5 size-[23px] rounded-full ring-4 ring-ink" />
            <p className="font-mono text-xs text-blue-soft">{s.n}</p>
            <h3 className="mt-2 text-2xl font-medium tracking-tight">{s.title}</h3>
            <p className="mt-2 text-mist/65">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
