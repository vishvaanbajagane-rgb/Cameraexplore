import { PropsWithChildren, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export interface CameraPartProps {
  /** resting (fully assembled) local position */
  position: [number, number, number];
  /** distance/direction this part travels once fully exploded */
  explodeOffset: [number, number, number];
  /** optional extra rotation (radians) applied at full explosion */
  explodeRotation?: [number, number, number];
  /** shared 0-1 explosion progress, mutated externally each frame */
  progressRef: React.MutableRefObject<number>;
  /** where in the 0-1 timeline this part starts moving */
  delay?: number;
  /** how much of the 0-1 timeline this part's motion spans */
  span?: number;
}

/**
 * A single physical component of the camera. Wraps its mesh children in a
 * group whose position/rotation is eased between "assembled" and "exploded"
 * states based on a shared scroll-driven progress ref, so parent components
 * never need to re-render React to drive the animation.
 */
export function CameraPart({
  position,
  explodeOffset,
  explodeRotation = [0, 0, 0],
  progressRef,
  delay = 0,
  span = 1,
  children,
}: PropsWithChildren<CameraPartProps>) {
  const group = useRef<THREE.Group>(null);
  const base = useMemo(() => new THREE.Vector3(...position), [position]);
  const offset = useMemo(() => new THREE.Vector3(...explodeOffset), [explodeOffset]);

  useFrame(() => {
    if (!group.current) return;
    const raw = (progressRef.current - delay) / span;
    const local = Math.min(1, Math.max(0, raw));
    const eased = 1 - Math.pow(1 - local, 3); // ease-out cubic

    group.current.position.set(
      base.x + offset.x * eased,
      base.y + offset.y * eased,
      base.z + offset.z * eased
    );
    group.current.rotation.set(
      explodeRotation[0] * eased,
      explodeRotation[1] * eased,
      explodeRotation[2] * eased
    );
  });

  return (
    <group ref={group} position={position}>
      {children}
    </group>
  );
}
