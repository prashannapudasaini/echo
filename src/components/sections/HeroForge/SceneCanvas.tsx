"use client";

import { Canvas } from "@react-three/fiber";
import { Scene3D } from "./Scene3D";

export default function SceneCanvas() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      <Scene3D />
    </Canvas>
  );
}