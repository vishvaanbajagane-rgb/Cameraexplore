import { useCallback, useRef, useState } from "react";
import { BEFORE_AFTER } from "@/data/gallery";

/** SECTION 08 — draggable comparison between an ordinary moment and the studio's captured result. */
export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.min(96, Math.max(4, pct)));
  }, []);

  return (
    <section className="relative w-full bg-void py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <p className="section-label">Section 08</p>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-light">
            The Before / After <span className="text-violet-glow">Experience</span>
          </h2>
        </div>

        <div
          ref={containerRef}
          className="relative aspect-[16/9] w-full select-none overflow-hidden rounded-3xl border border-white/10 cursor-ew-resize"
          onMouseDown={(e) => {
            dragging.current = true;
            updateFromClientX(e.clientX);
          }}
          onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
          onMouseUp={() => (dragging.current = false)}
          onMouseLeave={() => (dragging.current = false)}
          onTouchStart={(e) => updateFromClientX(e.touches[0].clientX)}
          onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
        >
          <img src={BEFORE_AFTER.after} alt="The masterpiece" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 overflow-hidden" style={{ width: `${split}%` }}>
            <img
              src={BEFORE_AFTER.before}
              alt="The ordinary moment"
              className="h-full object-cover"
              style={{ width: `${(100 / split) * 100}%`, maxWidth: "none" }}
            />
          </div>

          <div className="absolute inset-y-0 z-10" style={{ left: `calc(${split}% - 1px)` }}>
            <div className="h-full w-[2px] bg-white/80" />
            <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full glass-strong shadow-glow-sm">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M8 6l-6 6 6 6M16 6l6 6-6 6" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>

          <span className="pointer-events-none absolute left-5 top-5 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-wide2 text-white/80">
            The Moment
          </span>
          <span className="pointer-events-none absolute right-5 top-5 rounded-full glass px-3 py-1 font-mono text-[10px] uppercase tracking-wide2 text-white/80">
            The Masterpiece
          </span>
        </div>
      </div>
    </section>
  );
}
