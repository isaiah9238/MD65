import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useBox } from '@react-three/cannon';
import * as THREE from 'three';

const Animal = ({ pins, setPins }) => {
  const [ref, api] = useBox(() => ({ mass: 1, position: [0, 1, -40] }));
  const collectedPins = useRef([]);

  useEffect(() => {
    const fallenPins = pins.filter(p => {
        //This is a placeholder for checking if a pin has fallen
        return p.props.position[1] < 0.5;
    });
    collectedPins.current = fallenPins;
  }, [pins]);

  useFrame(() => {
    if (collectedPins.current.length > 0) {
      const targetPin = collectedPins.current[0];
      const targetPosition = new THREE.Vector3(...targetPin.props.position);

      const currentPosition = new THREE.Vector3();
        ref.current.getWorldPosition(currentPosition);


      const direction = targetPosition.clone().sub(currentPosition).normalize();
      const speed = 0.1;

      api.velocity.set(direction.x * speed, 0, direction.z * speed);

      if (currentPosition.distanceTo(targetPosition) < 1) {
        // Remove the pin from the scene
        const remainingPins = pins.filter(p => p.key !== targetPin.key);
        setPins(remainingPins);
        collectedPins.current.shift();
      }
    }
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
};

export default Animal;
