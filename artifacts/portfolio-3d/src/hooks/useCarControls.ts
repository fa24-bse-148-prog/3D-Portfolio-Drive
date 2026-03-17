import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface CarState {
  position: THREE.Vector3;
  rotation: number;
  speed: number;
}

const SPEED = 18;
const TURN_SPEED = 1.8;
const FRICTION = 0.92;
const MAX_SPEED = 30;
const BOUNDS = 85;

export function useCarControls() {
  const keys = useRef<Record<string, boolean>>({});
  const position = useRef(new THREE.Vector3(0, 0.35, 0));
  const rotation = useRef(0);
  const velocity = useRef(0);
  const [carState, setCarState] = useState<CarState>({
    position: new THREE.Vector3(0, 0.35, 0),
    rotation: 0,
    speed: 0,
  });

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = true;
    };
    const up = (e: KeyboardEvent) => {
      keys.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  const update = (delta: number) => {
    const k = keys.current;
    const forward =
      k["arrowup"] || k["w"] ? 1 : k["arrowdown"] || k["s"] ? -1 : 0;
    const turn = k["arrowleft"] || k["a"] ? 1 : k["arrowright"] || k["d"] ? -1 : 0;

    // Accelerate / brake
    velocity.current += forward * SPEED * delta;
    velocity.current = Math.max(-MAX_SPEED * 0.4, Math.min(MAX_SPEED, velocity.current));
    velocity.current *= FRICTION;

    // Turn (only when moving)
    if (Math.abs(velocity.current) > 0.1) {
      rotation.current += turn * TURN_SPEED * delta * Math.sign(velocity.current);
    }

    // Move forward in direction of rotation
    const dir = new THREE.Vector3(
      Math.sin(rotation.current),
      0,
      Math.cos(rotation.current)
    );

    position.current.addScaledVector(dir, velocity.current * delta);

    // Clamp to world bounds
    position.current.x = Math.max(-BOUNDS, Math.min(BOUNDS, position.current.x));
    position.current.z = Math.max(-BOUNDS, Math.min(BOUNDS, position.current.z));

    setCarState({
      position: position.current.clone(),
      rotation: rotation.current,
      speed: velocity.current,
    });

    return {
      position: position.current,
      rotation: rotation.current,
      speed: velocity.current,
    };
  };

  return { carState, update, position, rotation };
}
