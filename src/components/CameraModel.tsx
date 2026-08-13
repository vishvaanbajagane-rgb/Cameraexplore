import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { CameraPart } from "./CameraPart";
import { PartLabel } from "./PartLabel";
import { CAMERA_PART_INFO } from "@/data/cameraParts";

interface CameraModelProps {
  /** 0 = fully assembled, 1 = fully exploded. Mutated by the parent each frame. */
  progressRef: React.MutableRefObject<number>;
  showLabels?: boolean;
  autoRotate?: boolean;
  /** external manual rotation (radians) applied on top of auto-rotate, e.g. from drag */
  rotationY?: number;
  sensorGlow?: boolean;
}

const info = (id: string) => CAMERA_PART_INFO.find((p) => p.id === id)!;

/**
 * A stylised, fully-procedural camera built from primitive geometry.
 * Structured as named, independently animatable parts so a real .glb
 * scan can later replace the meshes 1:1 without touching the explode logic.
 */
export function CameraModel({
  progressRef,
  showLabels = false,
  autoRotate = true,
  rotationY = 0,
  sensorGlow = true,
}: CameraModelProps) {
  const rig = useRef<THREE.Group>(null);

  const mats = useMemo(() => {
    return {
      body: new THREE.MeshStandardMaterial({ color: "#1b1b22", roughness: 0.42, metalness: 0.55 }),
      bodyDark: new THREE.MeshStandardMaterial({ color: "#111116", roughness: 0.55, metalness: 0.4 }),
      metal: new THREE.MeshStandardMaterial({ color: "#3c3c48", roughness: 0.22, metalness: 0.9 }),
      metalLight: new THREE.MeshStandardMaterial({ color: "#54545f", roughness: 0.18, metalness: 0.85 }),
      glass: new THREE.MeshPhysicalMaterial({
        color: "#0c0c14",
        roughness: 0.05,
        metalness: 0,
        transmission: 0.92,
        thickness: 0.6,
        ior: 1.45,
        clearcoat: 1,
        clearcoatRoughness: 0.1,
        attenuationColor: new THREE.Color("#8b6bff"),
        attenuationDistance: 1.2,
      }),
      violetGlow: new THREE.MeshStandardMaterial({
        color: "#8b6bff",
        emissive: "#8b6bff",
        emissiveIntensity: 1.4,
        roughness: 0.3,
        metalness: 0.1,
      }),
      sensor: new THREE.MeshStandardMaterial({
        color: "#0a0a10",
        emissive: "#8b6bff",
        emissiveIntensity: 0.15,
        roughness: 0.35,
        metalness: 0.2,
      }),
      processorBoard: new THREE.MeshStandardMaterial({ color: "#0f1319", roughness: 0.6, metalness: 0.2 }),
      chip: new THREE.MeshStandardMaterial({
        color: "#050608",
        emissive: "#5ea8ff",
        emissiveIntensity: 0.5,
        roughness: 0.4,
      }),
      rubber: new THREE.MeshStandardMaterial({ color: "#0c0c10", roughness: 0.9, metalness: 0.05 }),
    };
  }, []);

  useFrame((_, delta) => {
    if (!rig.current) return;
    if (autoRotate) rig.current.rotation.y += delta * 0.18;
    if (rotationY) rig.current.rotation.y = rotationY;
    if (sensorGlow) {
      const pulse = 0.15 + Math.max(0, progressRef.current - 0.5) * 1.6;
      mats.sensor.emissiveIntensity = THREE.MathUtils.lerp(mats.sensor.emissiveIntensity, pulse, 0.06);
    }
  });

  return (
    <group ref={rig} dispose={null}>
      {/* ---------- LENS ASSEMBLY ---------- */}
      <CameraPart position={[0, -0.02, 1.55]} explodeOffset={[0, 0.05, 3.0]} progressRef={progressRef} delay={0} span={0.26}>
        <mesh material={mats.glass} castShadow>
          <cylinderGeometry args={[0.46, 0.5, 0.14, 48]} />
        </mesh>
        <mesh material={mats.violetGlow} position={[0, 0, -0.02]}>
          <torusGeometry args={[0.47, 0.02, 16, 48]} />
        </mesh>
        {showLabels && (
          <PartLabel title={info("lens").label} description={info("lens").description} progressRef={progressRef} revealAt={info("lens").revealAt} side="right" />
        )}
      </CameraPart>

      <CameraPart position={[0, -0.02, 1.0]} explodeOffset={[0, 0.02, 2.0]} explodeRotation={[0, 0.6, 0]} progressRef={progressRef} delay={0.03} span={0.28}>
        <mesh material={mats.bodyDark} castShadow>
          <cylinderGeometry args={[0.52, 0.52, 0.55, 48]} />
        </mesh>
        <mesh material={mats.metal} position={[0, 0, 0.32]}>
          <torusGeometry args={[0.52, 0.03, 16, 48]} />
        </mesh>
        <mesh material={mats.metal} position={[0, 0, -0.05]}>
          <torusGeometry args={[0.53, 0.025, 16, 48]} />
        </mesh>
      </CameraPart>

      <CameraPart position={[0, -0.02, 0.62]} explodeOffset={[0, 0, 1.0]} progressRef={progressRef} delay={0.08} span={0.28}>
        <mesh material={mats.metalLight}>
          <cylinderGeometry args={[0.56, 0.56, 0.12, 48]} />
        </mesh>
      </CameraPart>

      {/* ---------- BODY SHELLS ---------- */}
      <CameraPart position={[-0.25, -0.02, -0.05]} explodeOffset={[-1.8, -0.15, 0.45]} progressRef={progressRef} delay={0.5} span={0.3}>
        <RoundedBox args={[1.55, 1.15, 1.0]} radius={0.09} smoothness={4} material={mats.body} castShadow receiveShadow />
        <RoundedBox args={[0.4, 1.05, 0.9]} radius={0.12} smoothness={4} position={[-0.85, 0, -0.05]} material={mats.rubber} />
      </CameraPart>

      <CameraPart position={[0.55, -0.02, -0.35]} explodeOffset={[1.65, 0.18, -1.25]} progressRef={progressRef} delay={0.52} span={0.32}>
        <RoundedBox args={[0.5, 1.1, 0.85]} radius={0.09} smoothness={4} material={mats.bodyDark} castShadow />
        <mesh position={[0.26, 0.15, 0]} material={mats.metal}>
          <boxGeometry args={[0.02, 0.55, 0.5]} />
        </mesh>
      </CameraPart>

      {/* ---------- TOP PLATE + VIEWFINDER + SHUTTER ---------- */}
      <CameraPart position={[0, 0.6, -0.05]} explodeOffset={[0, 1.8, 0.15]} progressRef={progressRef} delay={0.2} span={0.28}>
        <RoundedBox args={[1.65, 0.16, 1.05]} radius={0.06} smoothness={4} material={mats.metal} castShadow />
      </CameraPart>

      <CameraPart position={[0.35, 0.72, 0.35]} explodeOffset={[0.4, 1.25, 0.45]} progressRef={progressRef} delay={0.24} span={0.26}>
        <mesh material={mats.metalLight}>
          <cylinderGeometry args={[0.11, 0.13, 0.09, 32]} />
        </mesh>
        <mesh material={mats.violetGlow} position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.02, 32]} />
        </mesh>
        {showLabels && (
          <PartLabel title={info("shutter").label} description={info("shutter").description} progressRef={progressRef} revealAt={info("shutter").revealAt} side="right" />
        )}
      </CameraPart>

      <CameraPart position={[0, 0.78, -0.42]} explodeOffset={[0, 1.55, -0.55]} progressRef={progressRef} delay={0.4} span={0.28}>
        <RoundedBox args={[0.38, 0.24, 0.34]} radius={0.05} smoothness={4} material={mats.bodyDark} castShadow />
        <mesh position={[0, 0, -0.18]} material={mats.glass}>
          <boxGeometry args={[0.2, 0.14, 0.02]} />
        </mesh>
        {showLabels && (
          <PartLabel title={info("viewfinder").label} description={info("viewfinder").description} progressRef={progressRef} revealAt={info("viewfinder").revealAt} side="left" />
        )}
      </CameraPart>

      {/* ---------- BATTERY DOOR ---------- */}
      <CameraPart position={[-0.3, -0.63, -0.15]} explodeOffset={[-0.3, -1.6, 0.45]} explodeRotation={[1.1, 0, 0]} progressRef={progressRef} delay={0.3} span={0.26}>
        <RoundedBox args={[0.55, 0.08, 0.6]} radius={0.03} smoothness={3} material={mats.bodyDark} />
      </CameraPart>

      {/* ---------- SENSOR ---------- */}
      <CameraPart position={[0.15, -0.02, -0.35]} explodeOffset={[0.15, 0.05, 0.9]} progressRef={progressRef} delay={0.58} span={0.26}>
        <mesh material={mats.sensor}>
          <boxGeometry args={[0.62, 0.5, 0.03]} />
        </mesh>
        <mesh position={[0, 0, 0.02]} material={mats.violetGlow}>
          <boxGeometry args={[0.5, 0.38, 0.005]} />
        </mesh>
        {showLabels && (
          <PartLabel title={info("sensor").label} description={info("sensor").description} progressRef={progressRef} revealAt={info("sensor").revealAt} side="right" />
        )}
      </CameraPart>

      {/* ---------- PROCESSOR BOARD ---------- */}
      <CameraPart position={[0.1, -0.02, -0.55]} explodeOffset={[0.15, -0.2, -1.8]} progressRef={progressRef} delay={0.72} span={0.28}>
        <mesh material={mats.processorBoard}>
          <boxGeometry args={[0.68, 0.55, 0.03]} />
        </mesh>
        <mesh position={[-0.15, 0.1, 0.03]} material={mats.chip}>
          <boxGeometry args={[0.16, 0.16, 0.03]} />
        </mesh>
        <mesh position={[0.12, -0.08, 0.03]} material={mats.chip}>
          <boxGeometry args={[0.22, 0.12, 0.02]} />
        </mesh>
        {showLabels && (
          <PartLabel title={info("processor").label} description={info("processor").description} progressRef={progressRef} revealAt={info("processor").revealAt} side="left" />
        )}
      </CameraPart>

      {/* ---------- GRIP DETAIL (static, part of front shell visually) ---------- */}
      <CameraPart position={[-0.78, -0.15, 0.3]} explodeOffset={[-1.9, -0.25, 0.7]} progressRef={progressRef} delay={0.5} span={0.3}>
        <RoundedBox args={[0.28, 0.75, 0.55]} radius={0.1} smoothness={4} material={mats.rubber} />
      </CameraPart>
    </group>
  );
}
