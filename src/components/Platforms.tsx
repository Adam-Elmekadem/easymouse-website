import { Android, Bluetooth, QR, Shield, Slides, Windows, Wifi } from "./Icons";

const items = [
  { icon: Android, label: "Android" },
  { icon: Windows, label: "Windows" },
  { icon: Wifi, label: "Wi-Fi" },
  { icon: QR, label: "QR pairing" },
  { icon: Slides, label: "Slides" },
  { icon: Shield, label: "Encrypted" },
  { icon: Bluetooth, label: "Bluetooth" },
];

export default function Platforms() {
  const row = [...items, ...items];
  return (
    <section aria-label="Works with" className="relative py-10">
      <div className="mx-auto max-w-5xl overflow-hidden px-5 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-16">
          {row.map(({ icon: I, label }, i) => (
            <div key={i} className="flex items-center gap-2.5 text-blue-soft/45 transition-colors hover:text-sky" aria-hidden={i >= items.length}>
              <I className="size-8" />
              <span className="text-sm font-medium tracking-tight">{label}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}
