import { useRef } from "react";
import * as THREE from "three";

interface BuildingProps {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  emissive?: string;
}

function Building({ position, size, color, emissive }: BuildingProps) {
  return (
    <mesh position={[position[0], position[1] + size[1] / 2, position[2]]} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={emissive || "#000000"}
        emissiveIntensity={emissive ? 0.3 : 0}
        roughness={0.3}
        metalness={0.6}
      />
    </mesh>
  );
}

function WindowStrip({
  position,
  size,
  color,
}: {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
}) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
    </mesh>
  );
}

export function Buildings() {
  const buildingData = [
    // About zone area
    { pos: [-60, 0, -55] as [number,number,number], size: [8, 30, 8] as [number,number,number], color: "#0f1f3d", em: "#3b82f6" },
    { pos: [-45, 0, -60] as [number,number,number], size: [6, 20, 6] as [number,number,number], color: "#0a1628", em: "#3b82f6" },
    { pos: [-70, 0, -45] as [number,number,number], size: [10, 25, 10] as [number,number,number], color: "#0d1e3a", em: "#60a5fa" },

    // Projects zone area
    { pos: [60, 0, -55] as [number,number,number], size: [8, 35, 8] as [number,number,number], color: "#1a0f3d", em: "#8b5cf6" },
    { pos: [45, 0, -60] as [number,number,number], size: [6, 22, 6] as [number,number,number], color: "#12092a", em: "#a78bfa" },
    { pos: [72, 0, -48] as [number,number,number], size: [10, 28, 10] as [number,number,number], color: "#160c35", em: "#7c3aed" },

    // Skills zone area
    { pos: [-60, 0, 55] as [number,number,number], size: [8, 28, 8] as [number,number,number], color: "#0a2030", em: "#06b6d4" },
    { pos: [-45, 0, 65] as [number,number,number], size: [6, 18, 6] as [number,number,number], color: "#051520", em: "#22d3ee" },
    { pos: [-70, 0, 50] as [number,number,number], size: [10, 22, 10] as [number,number,number], color: "#081e2e", em: "#0891b2" },

    // Contact zone area
    { pos: [60, 0, 55] as [number,number,number], size: [8, 26, 8] as [number,number,number], color: "#092018", em: "#10b981" },
    { pos: [45, 0, 65] as [number,number,number], size: [6, 16, 6] as [number,number,number], color: "#051510", em: "#34d399" },
    { pos: [72, 0, 48] as [number,number,number], size: [10, 20, 10] as [number,number,number], color: "#061a12", em: "#059669" },

    // Background filler
    { pos: [-80, 0, 20] as [number,number,number], size: [12, 40, 12] as [number,number,number], color: "#0a1628", em: "#1e40af" },
    { pos: [80, 0, -20] as [number,number,number], size: [12, 45, 12] as [number,number,number], color: "#0a1628", em: "#6d28d9" },
    { pos: [0, 0, -80] as [number,number,number], size: [14, 50, 14] as [number,number,number], color: "#0a1628", em: "#0e7490" },
    { pos: [0, 0, 80] as [number,number,number], size: [14, 38, 14] as [number,number,number], color: "#0a1628", em: "#065f46" },
  ];

  return (
    <group>
      {buildingData.map((b, i) => (
        <group key={i}>
          <Building position={b.pos} size={b.size} color={b.color} emissive={b.em} />
          {/* Window rows */}
          {Array.from({ length: Math.floor(b.size[1] / 4) }, (_, j) => (
            <WindowStrip
              key={j}
              position={[b.pos[0], b.pos[1] + 2 + j * 4, b.pos[2] + b.size[2] / 2 + 0.05]}
              size={[b.size[0] * 0.6, 1.5, 0.1]}
              color={b.em!}
            />
          ))}
        </group>
      ))}

      {/* Street lamps */}
      <StreetLamps />
    </group>
  );
}

function StreetLamps() {
  const lampPositions: [number, number, number][] = [
    [-20, 0, 8], [0, 0, 8], [20, 0, 8],
    [-20, 0, -8], [0, 0, -8], [20, 0, -8],
    [8, 0, -20], [8, 0, 0], [8, 0, 20],
    [-8, 0, -20], [-8, 0, 0], [-8, 0, 20],
  ];

  return (
    <group>
      {lampPositions.map((pos, i) => (
        <group key={i} position={pos}>
          {/* Pole */}
          <mesh position={[0, 3, 0]}>
            <cylinderGeometry args={[0.1, 0.15, 6, 8]} />
            <meshStandardMaterial color="#374151" metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Lamp head */}
          <mesh position={[0, 6.2, 0]}>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial color="#fef3c7" emissive="#fef3c7" emissiveIntensity={2} />
          </mesh>
          {/* Point light */}
          <pointLight position={[0, 6, 0]} intensity={3} distance={15} color="#fffbeb" />
        </group>
      ))}
    </group>
  );
}
