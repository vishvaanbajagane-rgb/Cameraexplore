import { useRef, useState } from "react";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { CameraScene } from "@/components/CameraScene";
import { CameraModel } from "@/components/CameraModel";

function InteractiveCamera({ autoRotate }: { autoRotate: boolean }) {
  const progressRef = useRef(0);
  return <CameraModel progressRef={progressRef} autoRotate={autoRotate} showLabels={false} />;
}

export function Explore() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [autoRotate, setAutoRotate] = useState(true);

  const reset = () => {
    controlsRef.current?.reset();
  };

  return (
    <section id="explore" className="relative h-[100svh] w-full overflow-hidden bg-void">
      <CameraScene cameraPosition={[0, 0.3, 5.2]} fov={32}>
        <InteractiveCamera autoRotate={autoRotate} />
        <OrbitControls
          ref={controlsRef}
          makeDefault
          enablePan={false}
          minDistance={3.2}
          maxDistance={8}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI - Math.PI / 4}
          enableDamping
          dampingFactor={0.08}
          touches={{ ONE: 1 /* rotate */, TWO: 2 /* dolly + pan -> zoom */ }}
          onDoubleClick={() => setAutoRotate(false)}
        />
      </CameraScene>

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 md:p-10">
        <div className="flex flex-col items-center pt-16 md:pt-8">
          <p className="section-label">The Camera Experience</p>
          <h2 className="mt-3 text-center font-display text-3xl md:text-5xl font-light">
            Hold it. Turn it. <span className="text-violet-glow">Feel it.</span>
          </h2>
        </div>

        <div className="flex items-end justify-between">
          <div className="flex flex-col gap-2 text-haze">
            <span className="font-mono text-[10px] tracking-wide2 uppercase">Drag to rotate &middot; Scroll to zoom</span>
            <span className="font-mono text-[10px] tracking-wide2 uppercase animate-pulseGlow">Scroll to discover</span>
          </div>

          <div className="pointer-events-auto flex gap-3">
            <button
              onClick={() => setAutoRotate((v) => !v)}
              className="glass rounded-full px-4 py-2 text-[11px] font-mono uppercase tracking-wide2 text-paper hover:bg-white/10 transition-colors"
            >
              {autoRotate ? "Pause Rotation" : "Auto Rotate"}
            </button>
            <button
              onClick={reset}
              className="glass rounded-full px-4 py-2 text-[11px] font-mono uppercase tracking-wide2 text-paper hover:bg-white/10 transition-colors"
            >
              Reset View
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
