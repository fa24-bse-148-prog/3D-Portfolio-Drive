import * as THREE from "three";
import { useRef } from "react";

// Shared materials (created once, never re-created)
const bodyMat = new THREE.MeshLambertMaterial({ color: "#1d4ed8" });
const cabinMat = new THREE.MeshLambertMaterial({ color: "#1e40af" });
const glassMat = new THREE.MeshLambertMaterial({ color: "#93c5fd", transparent: true, opacity: 0.35 });
const headlightMat = new THREE.MeshBasicMaterial({ color: "#fef9c3" });
const taillightMat = new THREE.MeshBasicMaterial({ color: "#ef4444" });
const tireMat = new THREE.MeshLambertMaterial({ color: "#1f2937" });
const rimMat = new THREE.MeshLambertMaterial({ color: "#9ca3af" });

// Shared geometries
const bodyGeo = new THREE.BoxGeometry(2.2, 0.7, 4.2);
const cabinGeo = new THREE.BoxGeometry(1.8, 0.65, 2.2);
const glassGeo = new THREE.BoxGeometry(1.65, 0.55, 0.05);
const headGeo = new THREE.BoxGeometry(0.45, 0.22, 0.08);
const tireGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.28, 10);
const rimGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.3, 6);

interface CarProps {
  groupRef: React.RefObject<THREE.Group | null>;
  wheelFRef: React.RefObject<THREE.Group | null>;
  wheelBRef: React.RefObject<THREE.Group | null>;
}

export function Car({ groupRef, wheelFRef, wheelBRef }: CarProps) {
  return (
    <group ref={groupRef}>
      {/* Body */}
      <mesh position={[0, 0.5, 0]} geometry={bodyGeo} material={bodyMat} />

      {/* Cabin */}
      <mesh position={[0, 1.15, -0.2]} geometry={cabinGeo} material={cabinMat} />

      {/* Windshield */}
      <mesh position={[0, 1.1, 0.9]} rotation={[0.15, 0, 0]} geometry={glassGeo} material={glassMat} />

      {/* Headlights */}
      <mesh position={[0.65, 0.48, 2.15]} geometry={headGeo} material={headlightMat} />
      <mesh position={[-0.65, 0.48, 2.15]} geometry={headGeo} material={headlightMat} />
      <pointLight position={[0, 0.5, 2.6]} intensity={3} distance={10} color="#fef9c3" decay={2} />

      {/* Tail lights */}
      <mesh position={[0.65, 0.48, -2.15]} geometry={headGeo} material={taillightMat} />
      <mesh position={[-0.65, 0.48, -2.15]} geometry={headGeo} material={taillightMat} />

      {/* Front axle group (animated) */}
      <group ref={wheelFRef}>
        <WheelSet zPos={1.3} />
      </group>

      {/* Rear axle group (animated) */}
      <group ref={wheelBRef}>
        <WheelSet zPos={-1.3} />
      </group>

      {/* Underglow */}
      <pointLight position={[0, -0.1, 0]} intensity={1.5} distance={5} color="#3b82f6" decay={2} />
    </group>
  );
}

function WheelSet({ zPos }: { zPos: number }) {
  return (
    <>
      {/* Left wheel */}
      <group position={[1.15, 0.28, zPos]}>
        <mesh rotation={[0, 0, Math.PI / 2]} geometry={tireGeo} material={tireMat} />
        <mesh rotation={[0, 0, Math.PI / 2]} geometry={rimGeo} material={rimMat} />
      </group>
      {/* Right wheel */}
      <group position={[-1.15, 0.28, zPos]}>
        <mesh rotation={[0, 0, Math.PI / 2]} geometry={tireGeo} material={tireMat} />
        <mesh rotation={[0, 0, Math.PI / 2]} geometry={rimGeo} material={rimMat} />
      </group>
    </>
  );
}
