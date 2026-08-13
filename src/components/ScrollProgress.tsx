import { useEffect, useState } from "react";

/** Thin fixed progress bar reflecting how far through the page the visitor has scrolled. */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const h = document.documentElement;
        const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
        setProgress(Math.min(1, Math.max(0, scrolled)));
        raf = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[70] h-[2px] bg-white/5">
      <div
        className="h-full bg-gradient-to-r from-violet via-violet-glow to-mist-blue"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
