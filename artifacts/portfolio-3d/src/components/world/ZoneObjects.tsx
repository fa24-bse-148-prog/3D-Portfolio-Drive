import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Static materials - created once
const cubeMatBlue = new THREE.MeshLambertMaterial({ color: "#3b82f6", emissive: "#3b82f6", emissiveIntensity: 0.5 });
const cubeMatPurple = new THREE.MeshLambertMaterial({ color: "#8b5cf6", emissive: "#8b5cf6", emissiveIntensity: 0.5 });
const cubeMatCyan = new THREE.MeshLambertMaterial({ color: "#06b6d4", emissive: "#06b6d4", emissiveIntensity: 0.5 });
const cubeMatGreen = new THREE.MeshLambertMaterial({ color: "#10b981", emissive: "#10b981", emissiveIntensity: 0.5 });
const ringMat1 = new THREE.MeshBasicMaterial({ color: "#3b82f6" });
const ringMat2 = new THREE.MeshBasicMaterial({ color: "#8b5cf6" });

// Shared low-poly geometries
const cubeGeo = new THREE.BoxGeometry(1.4, 1.4, 1.4);
const sphereGeo = new THREE.SphereGeometry(1, 8, 8); // Very low poly

function AnimatedCube({ position, material, offset = 0 }: {
  position: [number, number, number];
  material: THREE.Material;
  offset?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const t = useRef(offset);
  useFrame((_, delta) => {
    t.current += delta * 0.7;
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t.current) * 0.5;
      ref.current.rotation.y += delta * 0.8;
    }
  });
  return (
    <mesh ref={ref} position={position} geometry={cubeGeo} material={material} />
  );
}

function AnimatedSphere({ position, material, offset = 0 }: {
  position: [number, number, number];
  material: THREE.Material;
  offset?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const t = useRef(offset);
  useFrame((_, delta) => {
    t.current += delta * 0.6;
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t.current * 1.2) * 0.7;
    }
  });
  return (
    <mesh ref={ref} position={position} geometry={sphereGeo} material={material} />
  );
}

export function ZoneObjects() {
  return (
    <group>
      {/* About zone */}
      <AnimatedCube position={[-52, 4, -42]} material={cubeMatBlue} offset={0} />
      <AnimatedSphere position={[-46, 4.5, -37]} material={cubeMatBlue} offset={1.5} />

      {/* Projects zone */}
      <AnimatedCube position={[52, 4, -42]} material={cubeMatPurple} offset={0.5} />
      <AnimatedSphere position={[46, 4.5, -37]} material={cubeMatPurple} offset={2} />

      {/* Skills zone */}
      <AnimatedCube position={[-52, 4, 42]} material={cubeMatCyan} offset={1} />
      <AnimatedSphere position={[-46, 4.5, 37]} material={cubeMatCyan} offset={2.5} />

      {/* Contact zone */}
      <AnimatedCube position={[52, 4, 42]} material={cubeMatGreen} offset={1.5} />
      <AnimatedSphere position={[46, 4.5, 37]} material={cubeMatGreen} offset={3} />

      {/* Center rings */}
      <CenterRings />
    </group>
  );
}

function CenterRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ring1.current) {
      ring1.current.rotation.y += delta * 0.5;
      ring1.current.rotation.x = 0.8;
    }
    if (ring2.current) {
      ring2.current.rotation.y -= delta * 0.35;
      ring2.current.rotation.z = 1.0;
    }
  });

  return (
    <group position={[0, 6, 0]}>
      <mesh ref={ring1} material={ringMat1}>
        <torusGeometry args={[3, 0.12, 8, 40]} />
      </mesh>
      <mesh ref={ring2} material={ringMat2}>
        <torusGeometry args={[2.3, 0.09, 8, 32]} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={4} distance={18} color="#6366f1" decay={2} />
    </group>
  );
}
