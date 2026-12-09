"use client";

import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { releases as fallback, type Release } from "@/data/releases";

type Row = {
  version: string; released_on: string; channel: Release["channel"]; title: string; notes: string[];
  builds: { platform: "android" | "windows"; label: string; requirement: string; url: string | null; size: string | null; sha256: string | null }[];
};

// Download links live in Supabase (table `builds`); the static list is the offline fallback.
export function useReleases() {
  const [data, setData] = useState<Release[]>(fallback);
  useEffect(() => {
    let live = true;
    supabase
      .from("releases")
      .select("version, released_on, channel, title, notes, builds(platform, label, requirement, url, size, sha256)")
      .order("released_on", { ascending: false })
      .then(({ data: rows, error }) => {
        if (!live || error || !rows?.length) return;
        setData(
          (rows as Row[]).map((r) => ({
            version: r.version, date: r.released_on, channel: r.channel, title: r.title, notes: r.notes,
            builds: [...r.builds]
              .sort((a, b) => a.platform.localeCompare(b.platform))
              .map((b) => ({ platform: b.platform, label: b.label, requirement: b.requirement, file: b.url, size: b.size, sha256: b.sha256 })),
          })),
        );
      });
    return () => { live = false; };
  }, []);
  return { releases: data, latest: data.find((r) => r.channel === "stable") ?? data[0] };
}
