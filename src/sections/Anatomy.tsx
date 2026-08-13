import { useEffect, useMemo, useState } from "react";
import { CameraScene } from "@/components/CameraScene";
import { ExplodedCamera } from "@/components/ExplodedCamera";
import { Technology } from "./Technology";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { useShutterSound } from "@/hooks/useShutterSound";

/**
 * Maps the raw 0-1 scroll position within the tall Anatomy wrapper to the
 * camera's explode progress: disassemble -> hold on the sensor -> reassemble.
 */
function mapExplode(raw: number) {
  const DISASSEMBLE_END = 0.42;
  const HOLD_END = 0.66;
  if (raw <= DISASSEMBLE_END) return raw / DISASSEMBLE_END;
  if (raw <= HOLD_END) return 1;
  const reassembleRaw = (raw - HOLD_END) / (1 - HOLD_END);
  return 1 - Math.min(1, reassembleRaw);
}

function holdIntensity(raw: number) {
  const band = [0.36, 0.46, 0.6, 0.7];
  if (raw < band[0] || raw > band[3]) return 0;
  if (raw < band[1]) return (raw - band[0]) / (band[1] - band[0]);
  if (raw > band[2]) return 1 - (raw - band[2]) / (band[3] - band[2]);
  return 1;
}

export function Anatomy() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const [powered, setPowered] = useState(false);
  const { play, muted, toggleMute } = useShutterSound();

  const explodeProgress = useMemo(() => mapExplode(progress), [progress]);
  const techIntensity = useMemo(() => holdIntensity(progress), [progress]);
  const introOpacity = useMemo(() => 1 - Math.min(1, progress / 0.12), [progress]);
  const reassembledOpacity = useMemo(
    () => (progress > 0.92 ? (progress - 0.92) / 0.08 : 0),
    [progress]
  );

  useEffect(() => {
    if (reassembledOpacity > 0.98 && !powered) {
      setPowered(true);
      play();
    }
  }, [reassembledOpacity, powered, play]);

  return (
    <section id="anatomy" ref={ref} className="relative h-[560vh] w-full bg-void">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <CameraScene cameraPosition={[0, 0.3, 5.2]} fov={32} showParticles>
          <ExplodedCamera progress={explodeProgress} />
        </CameraScene>

        {/* Section 03 intro label */}
        <div
          className="pointer-events-none absolute inset-x-0 top-24 flex flex-col items-center px-6 transition-opacity duration-300"
          style={{ opacity: introOpacity }}
        >
          <p className="section-label">Scroll to Disassemble</p>
          <h2 className="mt-3 max-w-2xl text-balance text-center font-display text-3xl md:text-5xl font-light">
            Every part, <span className="text-violet-glow">explained.</span>
          </h2>
        </div>

        {/* Section 04 sensor tech overlay */}
        <Technology intensity={techIntensity} />

        {/* Section 05 reassembly / power-on */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-20 flex flex-col items-center px-6 text-center transition-opacity duration-500"
          style={{ opacity: reassembledOpacity }}
        >
          <div
            className={`mb-4 h-2 w-2 rounded-full bg-violet-glow transition-all duration-700 ${
              powered ? "shadow-glow scale-150" : "opacity-40"
            }`}
          />
          <h2 className="max-w-2xl text-balance font-display text-3xl md:text-5xl font-light">
            BUILT TO TURN
            <br />
            <span className="text-violet-glow">LIGHT INTO STORIES.</span>
          </h2>
        </div>

        <div className="pointer-events-none absolute bottom-6 inset-x-0 flex justify-center">
          <span className="font-mono text-[10px] tracking-wide2 uppercase text-haze">
            Keep scrolling
          </span>
        </div>

        <button
          onClick={toggleMute}
          aria-label={muted ? "Unmute shutter sound" : "Mute shutter sound"}
          className="pointer-events-auto absolute right-6 top-24 flex h-10 w-10 items-center justify-center rounded-full glass text-paper hover:bg-white/10 transition-colors"
        >
          {muted ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 9v6h4l5 5V4L8 9H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M17 9l4 6M21 9l-4 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 9v6h4l5 5V4L8 9H4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    </section>
  );
}
