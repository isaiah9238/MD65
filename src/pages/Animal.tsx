import React, { useRef, useEffect } from 'react';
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
  setPins: React.Dispatch<React.SetStateAction<Pin[]>>;
}

const Animal: React.FC<AnimalProps> = ({ fallenPins, setPins }) => {
  const [ref, api] = useBox(() => ({ mass: 1, position: [0, 1, -40] }));
  const collectedPins = useRef<Pin[]>([]);

  useEffect(() => {
    collectedPins.current = fallenPins;
  }, [fallenPins]);

  useFrame(() => {
    if (collectedPins.current.length > 0) {
      const targetPin = collectedPins.current[0];
      const targetPosition = new THREE.Vector3(...targetPin.position);

      const currentPosition = new THREE.Vector3();
      (ref.current as THREE.Mesh).getWorldPosition(currentPosition);


      const direction = targetPosition.clone().sub(currentPosition).normalize();
      const speed = 0.1;

      api.velocity.set(direction.x * speed, 0, direction.z * speed);

      if (currentPosition.distanceTo(targetPosition) < 1) {
        // Remove the pin from the scene
        setPins((prevPins) => prevPins.filter(p => p.id !== targetPin.id));
        collectedPins.current.shift();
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
