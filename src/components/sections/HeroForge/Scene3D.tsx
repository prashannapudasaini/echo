"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Stars, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

export function Scene3D() {
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.2;
      coreRef.current.rotation.x = t * 0.1;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.15;
      wireRef.current.rotation.x = -t * 0.05;
    }
  });

  return (
    <>
      {/* Lights */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <pointLight position={[-5, -5, -5]} intensity={50} color="#005AE2" />
      <pointLight position={[5, -5, 5]} intensity={50} color="#00F0FF" />

      {/* Particles */}
      <Stars radius={50} depth={50} count={2500} factor={4} fade speed={1} />

      {/* Main object */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <group position={[3, 0, -2]}>
          
          {/* Core */}
          <mesh ref={coreRef} scale={1.8}>
            <icosahedronGeometry args={[1, 1]} />
            <MeshDistortMaterial
              color="#161922"
              emissive="#0B0D12"
              metalness={0.9}
              roughness={0.2}
              distort={0.3}
              speed={2}
            />
          </mesh>

          {/* Wireframe shell */}
          <mesh ref={wireRef} scale={2.2}>
            <icosahedronGeometry args={[1, 2]} />
            <meshStandardMaterial
              color="#00F0FF"
              wireframe
              transparent
              opacity={0.3}
              emissive="#005AE2"
              emissiveIntensity={2}
            />
          </mesh>

        </group>
      </Float>
    </>
  );
}