export function Footer() {
  return (
    <footer className="relative w-full border-t border-white/10 bg-void-deep py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
        <span className="font-display text-sm tracking-wide2 uppercase text-paper">
          Camera<span className="text-violet-glow">//</span>Explore
        </span>
        <p className="font-mono text-[10px] tracking-wide2 uppercase text-haze">
          &copy; {new Date().getFullYear()} Camera // Explore Studio. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
