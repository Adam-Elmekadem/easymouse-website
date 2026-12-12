"use client";

import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const phones = [
  { src: "/screens/phone-home.jpg", label: "Home", alt: "EasyMouse phone app home screen with the pair button and Touchpad, Present and Keyboard modes" },
  { src: "/screens/phone-touchpad.jpg", label: "Touchpad", alt: "Touchpad screen with Precise, Balanced and Fast speeds and left and right buttons" },
  { src: "/screens/phone-present.jpg", label: "Present", alt: "Present screen with a speaking timer and big Back and Next slide buttons" },
  { src: "/screens/phone-settings.jpg", label: "Settings", alt: "Settings screen with sounds, haptics, reduce motion and the privacy note" },
];

function Phone({ src, alt, priority }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-[2.2rem] bg-ink p-1.5 shadow-[0_30px_80px_-20px_rgb(47_107_255/0.45)] ring-1 ring-white/12">
      <Image src={src} alt={alt} width={1170} height={2532} sizes="(max-width: 768px) 60vw, 260px" priority={priority} className="h-auto w-full rounded-[1.8rem]" />
    </div>
  );
}

export default function Screens() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".scr-window", {
        y: 80, rotateX: 14, opacity: 0, duration: 1.2, ease: "power3.out", transformPerspective: 1400,
        scrollTrigger: { trigger: ".scr-window", start: "top 85%" },
      });
      gsap.to(".scr-window", {
        y: -40, ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.utils.toArray<HTMLElement>(".scr-phone").forEach((el, i) => {
        gsap.from(el, {
          y: 120, opacity: 0, duration: 1, ease: "power3.out", delay: i * 0.08,
          scrollTrigger: { trigger: ".scr-phones", start: "top 85%" },
        });
        gsap.to(el, {
          y: i % 2 ? -60 : -20, ease: "none",
          scrollTrigger: { trigger: ".scr-phones", start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section id="screens" ref={ref} className="relative scroll-mt-20 overflow-x-clip py-24">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-40 h-[520px] w-[1100px] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,#3b2bb5_0%,transparent_65%)] opacity-40 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5">
        <p className="text-sm font-medium text-blue-soft">The real apps</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          One scan on your PC, <em className="italic text-gradient">then it&apos;s all in your hand</em>
        </h2>
        <p className="mt-5 max-w-xl text-mist/65">
          Real screens from EasyMouse: the Windows companion shows a QR code and a 6-digit code, and you approve the phone before anything moves.
        </p>

        <figure className="scr-window mt-14 overflow-hidden rounded-2xl bg-night ring-1 ring-white/10 shadow-[0_40px_120px_-30px_rgb(47_107_255/0.5)]">
          <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="ml-3 text-xs text-mist/45">EasyMouse for Windows</span>
          </div>
          <Image src="/screens/3-pair-code.png" alt="EasyMouse Windows companion pairing screen with a QR code and a 6-digit code" width={1280} height={749} sizes="(max-width: 1200px) 100vw, 1152px" className="h-auto w-full" />
        </figure>

        <div className="scr-phones mt-20 grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-6">
          {phones.map((p, i) => (
            <figure key={p.src} className="scr-phone">
              <Phone src={p.src} alt={p.alt} priority={i === 0} />
              <figcaption className="mt-4 text-center text-sm text-mist/60">{p.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
