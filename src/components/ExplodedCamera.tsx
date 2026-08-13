import { useFrame, useThree } from "@react-three/fiber";
import { useLerpedProgress } from "@/hooks/useLerpedProgress";
import { CameraModel } from "./CameraModel";

interface ExplodedCameraProps {
  /** raw scroll-driven progress, 0 (assembled) -> 1 (fully exploded) -> back to 0 (reassembled) */
  progress: number;
}

/**
 * Scroll-choreographed exploded view. Consumes a raw progress value from
 * the DOM/scroll layer, smooths it, drives the shared CameraModel's part
 * animation, and gently dollies the camera outward as things spread apart.
 */
export function ExplodedCamera({ progress }: ExplodedCameraProps) {
  const { camera } = useThree();
  const smoothed = useLerpedProgress(progress, 0.13);

  useFrame(() => {
    const p = smoothed.current;
    camera.position.z = 5.8 + p * 1.35;
    camera.position.y = 0.05 + p * 0.22;
    camera.lookAt(0, -0.08, 0);
  });

  return <CameraModel progressRef={smoothed} showLabels autoRotate={false} sensorGlow />;
}
