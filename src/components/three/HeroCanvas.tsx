"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function CuteOrbs({ progress }: { progress: number }) {
  const group = useRef<THREE.Group>(null);
  const meshes = useMemo(
    () =>
      [
        { pos: [-1.5, 0.5, 0] as const, color: "#f472b6", scale: 0.32 },
        { pos: [1.35, -0.15, -0.3] as const, color: "#fb7185", scale: 0.26 },
        { pos: [0.15, 1.05, -0.7] as const, color: "#fda4af", scale: 0.2 },
        { pos: [-0.7, -0.85, 0.25] as const, color: "#ffe4e6", scale: 0.28 },
        { pos: [0.9, 0.7, 0.4] as const, color: "#db2777", scale: 0.18 },
      ] as const,
    [],
  );

  useFrame(() => {
    if (!group.current) return;
    group.current.rotation.y = progress * Math.PI * 0.5;
    group.current.position.y = Math.sin(progress * Math.PI) * 0.2;
  });

  return (
    <group ref={group}>
      {meshes.map((m, i) => (
        <Float
          key={i}
          speed={1.4 + i * 0.15}
          floatIntensity={0.7}
          rotationIntensity={0.35}
        >
          <mesh position={m.pos} scale={m.scale}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial
              color={m.color}
              roughness={0.25}
              metalness={0.15}
              emissive={m.color}
              emissiveIntensity={0.2}
            />
          </mesh>
        </Float>
      ))}
      <Sparkles count={56} scale={6} size={2.2} speed={0.4} color="#f9a8d4" />
    </group>
  );
}

export function HeroCanvas({ progress }: { progress: number }) {
  return (
    <Canvas
      className="!absolute inset-0"
      camera={{ position: [0, 0, 4.2], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 2]} intensity={1} color="#ffe4e6" />
      <CuteOrbs progress={progress} />
    </Canvas>
  );
}
