import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface CarProps {
  position: THREE.Vector3;
  rotation: number;
}

export function Car({ position, rotation }: CarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelFL = useRef<THREE.Mesh>(null);
  const wheelFR = useRef<THREE.Mesh>(null);
  const wheelBL = useRef<THREE.Mesh>(null);
  const wheelBR = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.position.copy(position);
    groupRef.current.rotation.y = rotation;

    // Spin wheels
    const spin = delta * 5;
    if (wheelFL.current) wheelFL.current.rotation.x += spin;
    if (wheelFR.current) wheelFR.current.rotation.x += spin;
    if (wheelBL.current) wheelBL.current.rotation.x += spin;
    if (wheelBR.current) wheelBR.current.rotation.x += spin;
  });

  return (
    <group ref={groupRef}>
      {/* Car body - main */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2.2, 0.8, 4.4]} />
        <meshStandardMaterial color="#1d4ed8" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Car cabin */}
      <mesh position={[0, 1.2, -0.2]} castShadow>
        <boxGeometry args={[1.8, 0.7, 2.4]} />
        <meshStandardMaterial color="#1e40af" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Windshield */}
      <mesh position={[0, 1.15, 0.95]} rotation={[Math.PI * 0.1, 0, 0]}>
        <boxGeometry args={[1.7, 0.6, 0.05]} />
        <meshStandardMaterial
          color="#93c5fd"
          transparent
          opacity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Rear window */}
      <mesh position={[0, 1.15, -1.3]} rotation={[-Math.PI * 0.1, 0, 0]}>
        <boxGeometry args={[1.7, 0.55, 0.05]} />
        <meshStandardMaterial
          color="#93c5fd"
          transparent
          opacity={0.4}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Hood */}
      <mesh position={[0, 0.65, 1.7]} castShadow>
        <boxGeometry args={[2.0, 0.3, 0.8]} />
        <meshStandardMaterial color="#1d4ed8" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Front headlights */}
      <mesh position={[0.7, 0.5, 2.25]}>
        <boxGeometry args={[0.5, 0.25, 0.1]} />
        <meshStandardMaterial color="#fef3c7" emissive="#fef3c7" emissiveIntensity={3} />
      </mesh>
      <mesh position={[-0.7, 0.5, 2.25]}>
        <boxGeometry args={[0.5, 0.25, 0.1]} />
        <meshStandardMaterial color="#fef3c7" emissive="#fef3c7" emissiveIntensity={3} />
      </mesh>

      {/* Headlight glow */}
      <pointLight position={[0.7, 0.5, 2.4]} intensity={5} distance={12} color="#fef9c3" />
      <pointLight position={[-0.7, 0.5, 2.4]} intensity={5} distance={12} color="#fef9c3" />

      {/* Tail lights */}
      <mesh position={[0.7, 0.5, -2.25]}>
        <boxGeometry args={[0.4, 0.2, 0.1]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-0.7, 0.5, -2.25]}>
        <boxGeometry args={[0.4, 0.2, 0.1]} />
        <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={2} />
      </mesh>

      {/* Wheels */}
      <Wheel ref={wheelFL} position={[1.15, 0.25, 1.3]} />
      <Wheel ref={wheelFR} position={[-1.15, 0.25, 1.3]} />
      <Wheel ref={wheelBL} position={[1.15, 0.25, -1.3]} />
      <Wheel ref={wheelBR} position={[-1.15, 0.25, -1.3]} />

      {/* Neon underglow */}
      <pointLight position={[0, -0.1, 0]} intensity={2} distance={6} color="#3b82f6" />
    </group>
  );
}

const Wheel = ({
  position,
  ref: _ref,
}: {
  position: [number, number, number];
  ref?: React.Ref<THREE.Mesh>;
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group position={position}>
      {/* Tire */}
      <mesh ref={meshRef} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 0.3, 20]} />
        <meshStandardMaterial color="#1f2937" roughness={0.9} />
      </mesh>
      {/* Rim */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.22, 0.22, 0.32, 8]} />
        <meshStandardMaterial color="#9ca3af" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Hubcap center */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 0.35, 8]} />
        <meshStandardMaterial color="#60a5fa" emissive="#60a5fa" emissiveIntensity={1} />
      </mesh>
    </group>
  );
};
