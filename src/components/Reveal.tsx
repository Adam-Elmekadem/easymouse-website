"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

// Reveals every [data-reveal] child with a staggered rise as it scrolls into view.
export default function Reveal({ children, className, stagger = 0.08 }: { children: ReactNode; className?: string; stagger?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      gsap.set(items, { y: 40, opacity: 0, filter: "blur(6px)" });
      ScrollTrigger.batch(items, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, ease: "power3.out", stagger }),
      });
    },
    { scope: ref },
  );
  return <div ref={ref} className={className}>{children}</div>;
}
