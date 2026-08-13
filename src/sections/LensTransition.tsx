import { useMemo } from "react";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { HERO_PHOTOGRAPH } from "@/data/gallery";

/** SECTION 06 — the camera's lens becomes an aperture that opens onto the photography gallery. */
export function LensTransition() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();

  const irisPercent = useMemo(() => 4 + progress * 140, [progress]);
  const textOpacity = useMemo(() => {
    if (progress < 0.15) return progress / 0.15;
    if (progress > 0.6) return Math.max(0, 1 - (progress - 0.6) / 0.3);
    return 1;
  }, [progress]);

  return (
    <section ref={ref} className="relative h-[220vh] w-full bg-void-deep">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-black">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage: `url(${HERO_PHOTOGRAPH})`,
            clipPath: `circle(${irisPercent}% at 50% 50%)`,
          }}
        />
        <div className="absolute inset-0 bg-black" style={{ opacity: 1 - Math.min(1, progress * 1.4) }} />

        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center px-6"
          style={{ opacity: textOpacity }}
        >
          <h2 className="text-center font-display text-4xl md:text-7xl font-light text-white text-balance drop-shadow-[0_0_40px_rgba(0,0,0,0.6)]">
            THIS IS
            <br />
            <span className="text-violet-glow">WHAT IT CAN SEE.</span>
          </h2>
        </div>

        {/* aperture blade ring for texture */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ opacity: Math.max(0, 1 - progress * 3) }}
        >
          <div className="h-40 w-40 md:h-56 md:w-56 rounded-full border border-white/25" />
        </div>
      </div>
    </section>
  );
}
