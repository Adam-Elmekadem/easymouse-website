import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const LogoMark = (p: P) => (
  <svg viewBox="0 0 32 32" {...p}>
    <defs>
      <linearGradient id="lm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6f9bff" />
        <stop offset="1" stopColor="#a78bfa" />
      </linearGradient>
    </defs>
    <rect x="8" y="3" width="16" height="26" rx="8" fill="none" stroke="url(#lm)" strokeWidth="2.2" />
    <path d="M16 8v5" stroke="url(#lm)" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);
export const Cursor = (p: P) => (
  <svg viewBox="0 0 24 24" {...p}><path d="M4 3l16 7-7 2.2L10.6 20z" fill="currentColor" /></svg>
);
export const Arrow = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Send = (p: P) => (
  <svg viewBox="0 0 24 24" {...p}><path d="M4 12l16-8-6 16-2.5-6.5z" fill="currentColor" /></svg>
);
export const Plus = (p: P) => (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>);
export const Touchpad = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="3" y="4" width="18" height="13" rx="3" /><path d="M3 13h18M12 13v4" /></svg>
);
export const Slides = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M12 16v4M8 20h8M10 8.5l4 1.5-4 1.5z" /></svg>
);
export const Keyboard = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="2.5" y="6" width="19" height="12" rx="2.5" /><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M8 14h8" /></svg>
);
export const QR = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><rect x="3.5" y="3.5" width="6" height="6" rx="1" /><rect x="14.5" y="3.5" width="6" height="6" rx="1" /><rect x="3.5" y="14.5" width="6" height="6" rx="1" /><path d="M14.5 14.5h2.5v2.5M20.5 14.5v.01M14.5 20.5h6v-3" /></svg>
);
export const Wifi = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 16a4.7 4.7 0 0 1 6.4 0M12 19.5h.01" /></svg>
);
export const Bluetooth = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M7 7l10 10-5 4V3l5 4L7 17" /></svg>
);
export const Shield = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>
);
export const Bolt = (p: P) => (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>);
export const Android = (p: P) => (
  <svg viewBox="0 0 24 24" {...base} {...p}><path d="M5 10a7 7 0 0 1 14 0v7H5zM7.5 4.5 9 6.5M16.5 4.5 15 6.5" /><path d="M9.5 10.5h.01M14.5 10.5h.01" /></svg>
);
export const Windows = (p: P) => (
  <svg viewBox="0 0 24 24" {...p}><path fill="currentColor" d="M3 5.5l7.5-1v7H3zM11.5 4.4 21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.4z" /></svg>
);
export const Download = (p: P) => (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
export const Check = (p: P) => (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const Clock = (p: P) => (<svg viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>);
export const Archive = (p: P) => (<svg viewBox="0 0 24 24" {...base} {...p}><rect x="3" y="4" width="18" height="5" rx="1.5" /><path d="M5 9v10h14V9M10 13h4" /></svg>);
export const Chevron = (p: P) => (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M6 9l6 6 6-6" /></svg>);
export const Mic = (p: P) => (<svg viewBox="0 0 24 24" {...base} {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></svg>);
