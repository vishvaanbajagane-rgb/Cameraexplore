import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

/**
 * Smooths a fast-changing scroll-progress value (0-1) into an eased
 * ref that 3D components can read every frame without re-rendering React.
 */
export function useLerpedProgress(target: number, smoothing = 0.08) {
  const value = useRef(target);
  useFrame(() => {
    value.current += (target - value.current) * smoothing;
  });
  return value;
}
