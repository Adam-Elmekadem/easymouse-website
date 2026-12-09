import { Archive, Check, Clock } from "./Icons";

const styles = {
  stable: { cls: "from-blue/30 to-blue/10 text-sky border-blue-soft/50 shadow-[0_0_18px_-4px_rgb(47_107_255/0.8)]", icon: Check, label: "Latest stable" },
  beta: { cls: "from-violet/35 to-violet/10 text-violet-soft border-violet-soft/50 shadow-[0_0_18px_-4px_rgb(124_77_255/0.8)]", icon: Clock, label: "Beta" },
  archived: { cls: "from-navy-2/80 to-navy/40 text-mist/70 border-white/15", icon: Archive, label: "Archived" },
  soon: { cls: "from-violet/25 to-navy-2/40 text-violet-soft border-violet-soft/40", icon: Clock, label: "Coming soon" },
} as const;

export default function StatusPill({ kind }: { kind: keyof typeof styles }) {
  const s = styles[kind];
  const I = s.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border bg-gradient-to-b px-2.5 py-1 text-xs font-medium ${s.cls}`}>
      <span className="grid size-4 place-items-center rounded-full bg-current/20"><I className="size-3" /></span>
      {s.label}
    </span>
  );
}
