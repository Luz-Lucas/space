"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Sphere, Stars } from "@react-three/drei";
import * as THREE from "three";

function Moon() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();

    // Base slow rotation
    meshRef.current.rotation.y += 0.0008;

    // Gentle float
    meshRef.current.position.y = Math.sin(t * 0.3) * 0.06;

    // Subtle pointer response
    meshRef.current.rotation.x +=
      (pointer.y * 0.08 - meshRef.current.rotation.x) * 0.02;
  });

  const handlePointerMove = (e: THREE.Event) => {
    const evt = e as unknown as { clientX: number; clientY: number };
    setPointer({
      x: (evt.clientX / window.innerWidth) * 2 - 1,
      y: -(evt.clientY / window.innerHeight) * 2 + 1,
    });
  };

  // Procedural moon-like material using MeshStandardMaterial
  const moonMaterial = new THREE.MeshStandardMaterial({
    color: new THREE.Color(0x9aa5b0),
    roughness: 0.92,
    metalness: 0.04,
    envMapIntensity: 0.3,
  });

  // Scale based on viewport
  const scale = Math.min(viewport.width * 0.28, 2.8);

  return (
    <mesh
      ref={meshRef}
      position={[0, 0, 0]}
      onPointerMove={handlePointerMove}
      castShadow
    >
      <sphereGeometry args={[scale, 72, 72]} />
      <primitive object={moonMaterial} />
    </mesh>
  );
}

function AmbientRing() {
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z = state.clock.getElapsedTime() * 0.04;
    ringRef.current.rotation.x = 0.3 + Math.sin(state.clock.getElapsedTime() * 0.1) * 0.02;
  });

  return (
    <mesh ref={ringRef} position={[0, 0, 0]}>
      <torusGeometry args={[3.6, 0.008, 2, 180]} />
      <meshBasicMaterial color={new THREE.Color(0x4a9ead)} transparent opacity={0.18} />
    </mesh>
  );
}

function SecondRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z = -state.clock.getElapsedTime() * 0.025;
    ref.current.rotation.x = -0.5;
  });
  return (
    <mesh ref={ref} position={[0, 0, 0]}>
      <torusGeometry args={[4.2, 0.004, 2, 180]} />
      <meshBasicMaterial color={new THREE.Color(0x4a9ead)} transparent opacity={0.08} />
    </mesh>
  );
}

export function MoonScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
      dpr={[1, 1.5]}
    >
      {/* Dramatic directional light from left */}
      <directionalLight
        position={[-6, 3, 4]}
        intensity={2.2}
        color={new THREE.Color(0xd4e8f0)}
      />
      {/* Faint fill from right */}
      <directionalLight
        position={[5, -1, 2]}
        intensity={0.15}
        color={new THREE.Color(0x4a9ead)}
      />
      {/* Ambient */}
      <ambientLight intensity={0.06} />

      <Stars
        radius={60}
        depth={40}
        count={1200}
        factor={1.2}
        saturation={0}
        fade
        speed={0.3}
      />

      <Moon />
      <AmbientRing />
      <SecondRing />
    </Canvas>
  );
}
