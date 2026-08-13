import { useEffect, useRef, useState } from "react";

interface Options {
  /** extra viewport-height offset before the tracked range starts counting */
  offset?: number;
}

/**
 * Tracks how far the viewport has scrolled through a given element,
 * returning a 0 -> 1 progress value for the element's full scrollable height.
 * Updates are throttled to one per animation frame.
 */
export function useScrollProgress<T extends HTMLElement>(options: Options = {}) {
  const ref = useRef<T | null>(null);
  const [progress, setProgress] = useState(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const compute = () => {
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = -rect.top + (options.offset ?? 0);
      const raw = total > 0 ? scrolled / total : 0;
      setProgress(Math.min(1, Math.max(0, raw)));
      rafId.current = null;
    };

    const onScroll = () => {
      if (rafId.current == null) {
        rafId.current = requestAnimationFrame(compute);
      }
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [options.offset]);

  return { ref, progress };
}
