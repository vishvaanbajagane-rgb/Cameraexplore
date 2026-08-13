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
  const smoothed = useLerpedProgress(progress, 0.09);

  useFrame(() => {
    const p = smoothed.current;
    camera.position.z = 5.2 + p * 1.6;
    camera.position.y = 0.3 + p * 0.4;
    camera.lookAt(0, 0, 0);
  });

  return <CameraModel progressRef={smoothed} showLabels autoRotate={false} sensorGlow />;
}
