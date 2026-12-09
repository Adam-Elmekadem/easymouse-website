// Production builds shown on the site.
// To publish a build: put the file in /public/downloads and set `file`, `size` and `sha256`.
// A build with `file: null` shows as "Coming soon".

export type Platform = "android" | "windows";

export type Build = {
  platform: Platform;
  label: string;
  requirement: string;
  file: string | null; // path under /public, or a full https URL (e.g. a GitHub Release asset)
  size: string | null;
  sha256: string | null;
};

export type Release = {
  version: string;
  date: string; // ISO date
  channel: "stable" | "beta" | "archived";
  title: string;
  notes: string[];
  builds: Build[];
};

export const releases: Release[] = [
  {
    version: "1.0.0",
    date: "2026-12-09",
    channel: "stable",
    title: "First release",
    notes: [
      "Touchpad: point, tap to click, two-finger scroll, right click",
      "Presentation controls: next, previous, start and exit slideshow",
      "Mini keyboard: text, arrows, copy, paste, undo, select all",
      "Pair by scanning a QR code; local network only, encrypted",
      "Dark interface in blue, purple and dark blue",
    ],
    builds: [
      {
        platform: "android",
        label: "Android app",
        requirement: "Android 7.0 or later",
        file: "https://github.com/Adam-Elmekadem/easymouse-website/releases/download/v1.0.0/EasyMouse-Android-1.0.0.apk",
        size: "73.9 MB",
        sha256: "45984874bbf872eba29bd71b24e6c8d2c8e09ebde27f19e13fc00b1e7afb8fc8",
      },
      {
        platform: "windows",
        label: "Windows companion",
        requirement: "Windows 10 or 11, 64-bit",
        file: "https://github.com/Adam-Elmekadem/easymouse-website/releases/download/v1.0.0/EasyMouse-Windows-1.0.0.exe",
        size: "63.4 MB",
        sha256: "48add96b3a85b175d83e2b9349d9fad85c5f4e60410d677650270a74302e15b8",
      },
    ],
  },
];

export const latest = releases.find((r) => r.channel === "stable") ?? releases[0];
