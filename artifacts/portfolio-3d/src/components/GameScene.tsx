import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Ground } from "./world/Ground";
import { Buildings } from "./world/Buildings";
import { Car } from "./Car";
import { ZoneObjects } from "./world/ZoneObjects";
import { useCarControls } from "../hooks/useCarControls";

export type Zone = "none" | "about" | "projects" | "skills" | "contact";

const ZONES = [
  { id: "about" as Zone, center: new THREE.Vector3(-50, 0, -40), radius: 15 },
  { id: "projects" as Zone, center: new THREE.Vector3(50, 0, -40), radius: 15 },
  { id: "skills" as Zone, center: new THREE.Vector3(-50, 0, 40), radius: 15 },
  { id: "contact" as Zone, center: new THREE.Vector3(50, 0, 40), radius: 15 },
];

interface GameSceneProps {
  onZoneChange: (zone: Zone) => void;
  onSpeedChange: (speed: number) => void;
  currentZone: Zone;
}

export function GameScene({ onZoneChange, onSpeedChange, currentZone }: GameSceneProps) {
  const { camera } = useThree();
  const { update } = useCarControls();
  const lastZone = useRef<Zone>("none");
  const smoothCamPos = useRef(new THREE.Vector3(0, 8, -16));
  const speedUpdateTimer = useRef(0);
  const carPosRef = useRef(new THREE.Vector3(0, 0.35, 0));
  const carRotRef = useRef(0);

  useFrame((_, delta) => {
    const clamped = Math.min(delta, 0.05);
    const state = update(clamped);

    carPosRef.current.copy(state.position);
    carRotRef.current = state.rotation;

    speedUpdateTimer.current += delta;
    if (speedUpdateTimer.current > 0.15) {
      onSpeedChange(state.speed);
      speedUpdateTimer.current = 0;
    }

    // Camera follow
    const sinR = Math.sin(state.rotation);
    const cosR = Math.cos(state.rotation);
    const camTarget = new THREE.Vector3(
      state.position.x - sinR * 16,
      state.position.y + 8,
      state.position.z - cosR * 16
    );
    smoothCamPos.current.lerp(camTarget, 0.08);
    camera.position.copy(smoothCamPos.current);
    camera.lookAt(state.position.x, state.position.y + 1.5, state.position.z);

    // Zone detection
    const px = state.position.x;
    const pz = state.position.z;
    let detected: Zone = "none";
    for (const zone of ZONES) {
      const dx = px - zone.center.x;
      const dz = pz - zone.center.z;
      if (dx * dx + dz * dz < zone.radius * zone.radius) {
        detected = zone.id;
        break;
      }
    }
    if (detected !== lastZone.current) {
      lastZone.current = detected;
      onZoneChange(detected);
    }
  });

  return (
    <>
      {/* Minimal lighting - no shadows */}
      <ambientLight intensity={0.6} color="#1a2a4a" />
      <directionalLight position={[30, 60, 20]} intensity={0.8} color="#c7d2fe" />

      {/* 4 zone accent lights only, low intensity, no shadows */}
      <pointLight position={[-50, 10, -40]} intensity={4} distance={25} color="#3b82f6" decay={2} />
      <pointLight position={[50, 10, -40]} intensity={4} distance={25} color="#8b5cf6" decay={2} />
      <pointLight position={[-50, 10, 40]} intensity={4} distance={25} color="#06b6d4" decay={2} />
      <pointLight position={[50, 10, 40]} intensity={4} distance={25} color="#10b981" decay={2} />

      <Ground />
      <Buildings />
      <ZoneObjects />
      <CarMesh posRef={carPosRef} rotRef={carRotRef} />

      <fog attach="fog" args={["#020817", 50, 130]} />
    </>
  );
}

// Car as a pure render component driven by refs (no state, no re-render)
function CarMesh({
  posRef,
  rotRef,
}: {
  posRef: React.RefObject<THREE.Vector3>;
  rotRef: React.RefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const wheelFRef = useRef<THREE.Group>(null);
  const wheelBRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.position.copy(posRef.current!);
    groupRef.current.rotation.y = rotRef.current!;
    const spin = delta * 4;
    if (wheelFRef.current) wheelFRef.current.rotation.x += spin;
    if (wheelBRef.current) wheelBRef.current.rotation.x += spin;
  });

  return <Car groupRef={groupRef} wheelFRef={wheelFRef} wheelBRef={wheelBRef} />;
}
