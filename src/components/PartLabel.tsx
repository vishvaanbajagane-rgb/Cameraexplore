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

/**
 * Small floating callout used during the exploded-camera sequence.
 * The label is intentionally kept compact so it never covers the camera
 * or the section headings while the user scrolls.
 */
export function PartLabel({ title, description, progressRef, revealAt, side = "right" }: PartLabelProps) {
  const ref = useRef<HTMLDivElement>(null);

  useFrame(() => {
    if (!ref.current) return;

    const p = progressRef.current;
    const t = Math.min(1, Math.max(0, (p - (revealAt - 0.07)) / 0.07));
    const x = side === "left" ? -18 : 18;
    const y = (1 - t) * 8;

    ref.current.style.opacity = String(t);
    ref.current.style.transform = `translate(${x}px, ${y}px) scale(0.72)`;
  });

  return (
    <Html
      center
      distanceFactor={2.2}
      className="pointer-events-none select-none"
      occlude={false}
      zIndexRange={[5, 0]}
    >
      <div
        ref={ref}
        className="glass-strong w-[170px] rounded-xl px-3 py-2.5 opacity-0 transition-none shadow-lg"
      >
        <div className="font-mono text-[9px] tracking-[0.22em] uppercase text-violet-glow">{title}</div>
        <p className="mt-1 text-[10px] leading-snug text-haze font-body">{description}</p>
      </div>
    </Html>
  );
}
