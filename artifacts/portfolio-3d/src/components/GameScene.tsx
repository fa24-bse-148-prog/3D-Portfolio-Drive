import { useRef, useCallback } from "react";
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
  const { carState, update, position, rotation } = useCarControls();
  const lastZone = useRef<Zone>("none");
  const smoothCamPos = useRef(new THREE.Vector3(0, 8, -16));
  const speedUpdateTimer = useRef(0);

  useFrame((_, delta) => {
    const clamped = Math.min(delta, 0.05);
    const state = update(clamped);

    // Throttle speed updates
    speedUpdateTimer.current += delta;
    if (speedUpdateTimer.current > 0.1) {
      onSpeedChange(state.speed);
      speedUpdateTimer.current = 0;
    }

    // Compute desired camera position behind car
    const carDir = new THREE.Vector3(
      Math.sin(state.rotation),
      0,
      Math.cos(state.rotation)
    );
    const camTarget = state.position
      .clone()
      .add(new THREE.Vector3(0, 8, 0))
      .addScaledVector(carDir, -16);

    // Smooth camera lerp
    smoothCamPos.current.lerp(camTarget, 0.07);
    camera.position.copy(smoothCamPos.current);
    camera.lookAt(
      state.position.x,
      state.position.y + 1.5,
      state.position.z
    );

    // Zone detection
    const carPos2D = new THREE.Vector2(state.position.x, state.position.z);
    let detected: Zone = "none";
    for (const zone of ZONES) {
      const zonePos2D = new THREE.Vector2(zone.center.x, zone.center.z);
      if (carPos2D.distanceTo(zonePos2D) < zone.radius) {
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
      {/* Ambient lighting */}
      <ambientLight intensity={0.3} color="#1e3a5f" />

      {/* Moon-like directional light */}
      <directionalLight
        position={[20, 50, 20]}
        intensity={0.5}
        color="#c7d2fe"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={200}
        shadow-camera-left={-100}
        shadow-camera-right={100}
        shadow-camera-top={100}
        shadow-camera-bottom={-100}
      />

      {/* Colored zone accent lights */}
      <pointLight position={[-50, 15, -40]} intensity={8} distance={30} color="#3b82f6" />
      <pointLight position={[50, 15, -40]} intensity={8} distance={30} color="#8b5cf6" />
      <pointLight position={[-50, 15, 40]} intensity={8} distance={30} color="#06b6d4" />
      <pointLight position={[50, 15, 40]} intensity={8} distance={30} color="#10b981" />

      {/* Scene objects */}
      <Ground />
      <Buildings />
      <ZoneObjects />

      {/* The car */}
      <Car position={carState.position} rotation={carState.rotation} />

      {/* Fog */}
      <fog attach="fog" args={["#020817", 40, 150]} />
    </>
  );
}
