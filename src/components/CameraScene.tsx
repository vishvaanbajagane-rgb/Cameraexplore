import { Suspense, PropsWithChildren } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, ContactShadows, Sparkles, PerspectiveCamera } from "@react-three/drei";
import { useIsMobile } from "@/hooks/useIsMobile";

interface CameraSceneProps {
  cameraPosition?: [number, number, number];
  fov?: number;
  showParticles?: boolean;
  showGround?: boolean;
}

/**
 * Shared Canvas + lighting rig used by every 3D moment on the site.
 * Keeps the "studio" look (key/rim/fill lights, soft contact shadow,
 * drifting particles) consistent while letting each section swap
 * only the camera model / controls it needs.
 */
export function CameraScene({
  cameraPosition = [0, 0.3, 5.2],
  fov = 32,
  showParticles = true,
  showGround = true,
  children,
}: PropsWithChildren<CameraSceneProps>) {
  const isMobile = useIsMobile();

  return (
    <Canvas
      shadows
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      className="!touch-none"
    >
      <PerspectiveCamera makeDefault position={cameraPosition} fov={fov} />
      <color attach="background" args={["#050508"]} />
      <fog attach="fog" args={["#050508", 6, 16]} />

      <ambientLight intensity={0.25} />
      <directionalLight
        position={[3, 4, 4]}
        intensity={2.2}
        color="#f4f2ff"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-4, 1, -2]} intensity={6} color="#8b6bff" distance={9} />
      <pointLight position={[3, -1.5, -3]} intensity={4} color="#5ea8ff" distance={9} />
      <spotLight position={[0, 5, 2]} angle={0.4} penumbra={1} intensity={1.2} color="#ffffff" />

      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={0.6} />
        {children}
        {showGround && (
          <ContactShadows position={[0, -1.35, 0]} opacity={0.55} scale={10} blur={2.4} far={3} color="#000000" />
        )}
        {showParticles && !isMobile && (
          <Sparkles count={70} scale={[8, 5, 8]} size={1.4} speed={0.25} color="#8b6bff" opacity={0.35} />
        )}
      </Suspense>
    </Canvas>
  );
}
