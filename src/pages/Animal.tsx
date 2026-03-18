import React, { useRef } from 'react';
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
  const [ref, api] = useBox(() => ({ mass: 1, position: [0, 1, -40], linearDamping: 0.1 }));
  
  // Ref to track the index of the current target pin
  const currentTargetIndexRef = useRef(0);
  // Ref to track the previous state of fallenPins to detect changes
  const prevFallenPinsRef = useRef(fallenPins);

  useFrame(() => {
    // If the fallenPins prop has changed, reset the target index
    if (fallenPins !== prevFallenPinsRef.current) {
      currentTargetIndexRef.current = 0;
      prevFallenPinsRef.current = fallenPins;
    }

    const currentTargetIndex = currentTargetIndexRef.current;
    
    // Check if there are any pins and if the current index is valid
    if (fallenPins.length > 0 && currentTargetIndex < fallenPins.length) {
      const currentTarget = fallenPins[currentTargetIndex];
      const targetPosition = new THREE.Vector3(...currentTarget.position);
      const currentPosition = new THREE.Vector3();
      
      // This is safe because the ref is passed to the mesh
      (ref.current as THREE.Mesh).getWorldPosition(currentPosition);

      // If far from the target, move towards it
      if (currentPosition.distanceTo(targetPosition) > 1.5) {
        const direction = targetPosition.clone().sub(currentPosition).normalize();
        const speed = 5;
        api.velocity.set(direction.x * speed, 0, direction.z * speed);
      } else {
        // If close enough, move to the next target
        currentTargetIndexRef.current++;
      }
    } else if (fallenPins.length > 0) {
      // If we've visited all pins, move off-screen
      api.velocity.set(0, 0, 20);
    }
  });

  return (
    <mesh ref={ref as React.Ref<THREE.Mesh> | undefined}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
};

export default Animal;
