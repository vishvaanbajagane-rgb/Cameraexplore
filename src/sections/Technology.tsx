import { SENSOR_SPECS } from "@/data/cameraParts";

interface TechnologyProps {
  /** 0-1, how visible/settled this overlay should be (driven by the parent's scroll hold phase) */
  intensity: number;
}

/**
 * DOM overlay shown while the exploded camera "holds" on the sensor —
 * the SECTION 04 "heart of the camera" technology reveal.
 */
export function Technology({ intensity }: TechnologyProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 transition-opacity duration-300"
      style={{ opacity: intensity }}
    >
      <p className="section-label">The Heart of the Camera</p>
      <h2 className="mt-3 max-w-3xl text-balance text-center font-display text-4xl md:text-6xl font-light leading-[1.02]">
        EVERY IMAGE
        <br />
        <span className="text-violet-glow">STARTS HERE.</span>
      </h2>

      <div
        className="mt-10 grid w-full max-w-3xl grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
        style={{ transform: `translateY(${(1 - intensity) * 20}px)` }}
      >
        {SENSOR_SPECS.map((spec) => (
          <div key={spec.label} className="glass rounded-2xl px-4 py-4 text-center">
            <div className="font-display text-xl md:text-2xl text-paper">
              {spec.value}
              <span className="ml-1 text-xs text-violet-glow align-top">{spec.unit}</span>
            </div>
            <div className="mt-1 font-mono text-[10px] uppercase tracking-wide2 text-haze">{spec.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
