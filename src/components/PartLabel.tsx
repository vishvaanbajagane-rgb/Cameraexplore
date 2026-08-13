import { useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

interface PartLabelProps {
  title: string;
  description: string;
  progressRef: React.MutableRefObject<number>;
  revealAt: number;
  side?: "left" | "right";
}

/** A floating glass label that fades/rises in as the camera reaches a given explosion progress. */
export function PartLabel({ title, description, progressRef, revealAt, side = "right" }: PartLabelProps) {
  const ref = useRef<HTMLDivElement>(null);

  useFrame(() => {
    if (!ref.current) return;
    const p = progressRef.current;
    const t = Math.min(1, Math.max(0, (p - (revealAt - 0.07)) / 0.07));
    ref.current.style.opacity = String(t);
    ref.current.style.transform = `translateY(${(1 - t) * 10}px)`;
  });

  return (
    <Html center distanceFactor={7} className="pointer-events-none select-none" occlude={false} zIndexRange={[10, 0]}>
      <div
        ref={ref}
        className={`glass-strong rounded-2xl px-4 py-3 w-48 opacity-0 transition-none ${
          side === "left" ? "-translate-x-[110%]" : "translate-x-[10%]"
        }`}
      >
        <div className="font-mono text-[10px] tracking-wide3 uppercase text-violet-glow">{title}</div>
        <p className="mt-1 text-[11px] leading-snug text-haze font-body">{description}</p>
      </div>
    </Html>
  );
}
