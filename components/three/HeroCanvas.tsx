"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Sphere, MeshDistortMaterial } from "@react-three/drei";
import React, { useRef } from "react";
import * as THREE from "three";

const BLOBS = [
  { position: [5, 3, -2] as [number, number, number], color: "#16a34a", scale: 1.8, speed: 1.2, distort: 0.3 }, // Top Right
  { position: [-5, -2, -3] as [number, number, number], color: "#15803d", scale: 2.5, speed: 1.5, distort: 0.4 }, // Bottom Left
  { position: [-4, 3, -4] as [number, number, number], color: "#bbf7d0", scale: 2.2, speed: 1.1, distort: 0.2 }, // Top Left
  { position: [4, -4, -2] as [number, number, number], color: "#22c55e", scale: 2, speed: 1.4, distort: 0.35 } // Bottom Right
];

function FloatingNodes() {
  return (
    <>
      {BLOBS.map((blob, i) => (
        <Float 
          key={i} 
          speed={blob.speed} 
          rotationIntensity={0.8} 
          floatIntensity={1}
          position={blob.position}
        >
          <Sphere args={[1, 64, 64]} scale={blob.scale}>
            <MeshDistortMaterial
              color={blob.color}
              attach="material"
              distort={blob.distort}
              speed={blob.speed * 1.5}
              roughness={0.2}
              metalness={0.1}
              transparent={true}
              opacity={0.75}
            />
          </Sphere>
        </Float>
      ))}
    </>
  );
}

export function HeroCanvas() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-100">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[15, 10, 5]} intensity={1.5} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#22c55e" />
        <FloatingNodes />
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={true} />
      </Canvas>
    </div>
  );
}
