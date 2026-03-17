import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function FloatingCube({
  position,
  color,
  speed = 1,
}: {
  position: [number, number, number];
  color: string;
  speed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const t = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    t.current += delta * speed;
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t.current) * 0.5;
      ref.current.rotation.y += delta * 0.8;
      ref.current.rotation.x += delta * 0.3;
    }
  });

  return (
    <mesh ref={ref} position={[position[0], position[1], position[2]]} castShadow>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.9}
        roughness={0.1}
        wireframe={false}
      />
    </mesh>
  );
}

function FloatingSphere({
  position,
  color,
  speed = 1,
}: {
  position: [number, number, number];
  color: string;
  speed?: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const t = useRef(Math.random() * Math.PI * 2);

  useFrame((_, delta) => {
    t.current += delta * speed;
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t.current * 1.3) * 0.8;
      ref.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={ref} position={[position[0], position[1], position[2]]} castShadow>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.4}
        metalness={0.7}
        roughness={0.2}
      />
    </mesh>
  );
}

function ZoneSign({
  position,
  label,
  color,
}: {
  position: [number, number, number];
  label: string;
  color: string;
}) {
  const ref = useRef<THREE.Group>(null);
  const t = useRef(0);

  useFrame((_, delta) => {
    t.current += delta;
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t.current * 0.8) * 0.3;
    }
  });

  return (
    <group ref={ref} position={position}>
      {/* Sign pole */}
      <mesh position={[0, -3, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 6, 8]} />
        <meshStandardMaterial color="#374151" metalness={0.8} />
      </mesh>
      {/* Sign board */}
      <mesh>
        <boxGeometry args={[4, 1.2, 0.2]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} metalness={0.4} />
      </mesh>
    </group>
  );
}

export function ZoneObjects() {
  return (
    <group>
      {/* About zone decorations */}
      <FloatingCube position={[-52, 4, -42]} color="#3b82f6" speed={0.8} />
      <FloatingCube position={[-46, 5, -36]} color="#60a5fa" speed={1.1} />
      <FloatingSphere position={[-54, 5, -36]} color="#93c5fd" speed={0.7} />
      <ZoneSign position={[-50, 8, -40]} label="ABOUT" color="#1d4ed8" />

      {/* Projects zone decorations */}
      <FloatingCube position={[52, 4, -42]} color="#8b5cf6" speed={0.9} />
      <FloatingCube position={[46, 5, -36]} color="#a78bfa" speed={1.2} />
      <FloatingSphere position={[54, 5, -36]} color="#c4b5fd" speed={0.8} />
      <ZoneSign position={[50, 8, -40]} label="PROJECTS" color="#7c3aed" />

      {/* Skills zone decorations */}
      <FloatingCube position={[-52, 4, 42]} color="#06b6d4" speed={1.0} />
      <FloatingCube position={[-46, 5, 36]} color="#22d3ee" speed={0.75} />
      <FloatingSphere position={[-54, 5, 36]} color="#67e8f9" speed={1.1} />
      <ZoneSign position={[-50, 8, 40]} label="SKILLS" color="#0891b2" />

      {/* Contact zone decorations */}
      <FloatingCube position={[52, 4, 42]} color="#10b981" speed={1.1} />
      <FloatingCube position={[46, 5, 36]} color="#34d399" speed={0.85} />
      <FloatingSphere position={[54, 5, 36]} color="#6ee7b7" speed={0.9} />
      <ZoneSign position={[50, 8, 40]} label="CONTACT" color="#059669" />

      {/* Center feature - spinning ring */}
      <CenterFeature />
    </group>
  );
}

function CenterFeature() {
  const ringRef = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.5;
      ringRef.current.rotation.x = Math.PI / 4;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.3;
      ring2Ref.current.rotation.z = Math.PI / 3;
    }
  });

  return (
    <group position={[0, 6, 0]}>
      <mesh ref={ringRef}>
        <torusGeometry args={[3, 0.15, 16, 64]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.5} />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.5, 0.1, 16, 64]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.5} />
      </mesh>
      <pointLight position={[0, 0, 0]} intensity={6} distance={20} color="#6366f1" />
    </group>
  );
}
