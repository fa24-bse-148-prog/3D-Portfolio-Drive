import { useRef } from "react";
import * as THREE from "three";

export function Ground() {
  const groundRef = useRef<THREE.Mesh>(null);

  return (
    <group>
      {/* Main ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="#0a1628"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* Grid lines */}
      <gridHelper args={[200, 40, "#1e3a5f", "#0d2137"]} position={[0, 0.01, 0]} />

      {/* Road network */}
      <Roads />

      {/* Zone markers */}
      <ZoneMarkers />
    </group>
  );
}

function Roads() {
  return (
    <group>
      {/* Main road - horizontal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[180, 12]} />
        <meshStandardMaterial color="#111827" roughness={0.9} />
      </mesh>
      {/* Road markings */}
      {Array.from({ length: 18 }, (_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[-85 + i * 10 + 5, 0.03, 0]}>
          <planeGeometry args={[5, 0.5]} />
          <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.3} />
        </mesh>
      ))}

      {/* Cross road - vertical */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <planeGeometry args={[12, 180]} />
        <meshStandardMaterial color="#111827" roughness={0.9} />
      </mesh>

      {/* Glowing road edges */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, 6.5]}>
        <planeGeometry args={[180, 0.3]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.025, -6.5]}>
        <planeGeometry args={[180, 0.3]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function ZoneMarkers() {
  const zones = [
    { position: [-50, 0, -40] as [number, number, number], color: "#3b82f6", label: "ABOUT" },
    { position: [50, 0, -40] as [number, number, number], color: "#8b5cf6", label: "PROJECTS" },
    { position: [-50, 0, 40] as [number, number, number], color: "#06b6d4", label: "SKILLS" },
    { position: [50, 0, 40] as [number, number, number], color: "#10b981", label: "CONTACT" },
  ];

  return (
    <group>
      {zones.map((zone, i) => (
        <group key={i} position={zone.position}>
          {/* Zone platform */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
            <circleGeometry args={[15, 32]} />
            <meshStandardMaterial
              color={zone.color}
              emissive={zone.color}
              emissiveIntensity={0.15}
              transparent
              opacity={0.4}
            />
          </mesh>
          {/* Glowing ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
            <ringGeometry args={[14.5, 15.5, 64]} />
            <meshStandardMaterial
              color={zone.color}
              emissive={zone.color}
              emissiveIntensity={2}
              transparent
              opacity={0.8}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
