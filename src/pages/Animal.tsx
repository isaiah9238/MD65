import React, { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useBox } from '@react-three/cannon';
import * as THREE from 'three';

interface Pin {
  id: number;
  position: [number, number, number];
  isDown: boolean;
}

interface AnimalProps {
  fallenPins: Pin[];
}

const Animal: React.FC<AnimalProps> = ({ fallenPins }) => {
  const [ref, api] = useBox(() => ({ mass: 1, position: [0, 1, -40] }));
  const [targets, setTargets] = useState<Pin[]>([]);
  const [currentTarget, setCurrentTarget] = useState<Pin | null>(null);

  useEffect(() => {
    setTargets(fallenPins);
    if (fallenPins.length > 0) {
      setCurrentTarget(fallenPins[0]);
    }
  }, [fallenPins]);

  useFrame(() => {
    if (currentTarget) {
      const targetPosition = new THREE.Vector3(...currentTarget.position);
      const currentPosition = new THREE.Vector3();
      (ref.current as THREE.Mesh).getWorldPosition(currentPosition);

      if (currentPosition.distanceTo(targetPosition) > 1) {
        const direction = targetPosition.clone().sub(currentPosition).normalize();
        const speed = 5;
        api.velocity.set(direction.x * speed, 0, direction.z * speed);
      } else {
        const currentTargetIndex = targets.findIndex(p => p.id === currentTarget.id);
        if (currentTargetIndex < targets.length - 1) {
          setCurrentTarget(targets[currentTargetIndex + 1]);
        } else {
            api.velocity.set(0,0,20);
        }
      }
    }
  });

  return (
    <mesh ref={ref as any}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
};

export default Animal;
