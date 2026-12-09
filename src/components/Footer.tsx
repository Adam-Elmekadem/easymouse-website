import { LogoMark } from "./Icons";

export function CTA() {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-20">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-navy-2 via-navy to-night px-8 py-16 text-center">
        <div aria-hidden className="absolute left-1/2 top-0 h-72 w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(ellipse,#2f6bff,transparent_65%)] opacity-70 blur-2xl" />
        <div aria-hidden className="absolute -bottom-24 right-0 h-72 w-96 rounded-full bg-violet/30 blur-3xl" />
        <h2 className="relative text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          Leave the clicker <em className="italic text-gradient">at home</em>
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-mist/70">Your phone is already in your pocket. Give it a new job.</p>
        <a href="#builds" className="relative mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-sky">
          Download EasyMouse
        </a>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-mist/50 sm:flex-row">
        <span className="flex items-center gap-2 text-white/80"><LogoMark className="h-5 w-auto" /> EasyMouse</span>
        <nav className="flex gap-6">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#builds" className="hover:text-white">Downloads</a>
          <a href="#changelog" className="hover:text-white">Changelog</a>
        </nav>
        <span>© 2026 EasyMouse</span>
      </div>
    </footer>
  );
}
