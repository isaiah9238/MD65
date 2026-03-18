
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import './SolarFlyby.css';

const Sun = () => {
  const sunRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.001;
      const time = clock.getElapsedTime();
      const sunMaterial = sunRef.current.material as THREE.MeshStandardMaterial;
      sunMaterial.emissiveIntensity = Math.sin(time * 2) * 0.2 + 1.5;
    }
  });

  return (
    <mesh ref={sunRef} position={[0, 0, 0]}>
      <sphereGeometry args={[5, 64, 64]} />
      <meshStandardMaterial
        emissive="#ffdd00"
        emissiveIntensity={1.5}
        color="#ffdd00"
      />
    </mesh>
  );
};

const Planet = () => {
  const planetRef = useRef<THREE.Mesh>(null!);
  const orbitRadius = 15;
  const orbitSpeed = 0.5;

  useFrame(({ clock }) => {
    if (planetRef.current) {
      const time = clock.getElapsedTime() * orbitSpeed;
      const x = Math.cos(time) * orbitRadius;
      const z = Math.sin(time) * orbitRadius;
      planetRef.current.position.set(x, 0, z);
      planetRef.current.rotation.y += 0.005;
    }
  });

  return (
    <mesh ref={planetRef}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="#aa8866" />
    </mesh>
  );
};

const Spacecraft = () => {
    const spacecraftRef = useRef<THREE.Group>(null!)
  
    useFrame(({ clock, camera }) => {
      const time = clock.getElapsedTime() * 0.1;
      const x = Math.sin(time) * 40;
      const z = Math.cos(time) * 40;
      const y = Math.sin(time * 1.5) * 5;
  
      if (spacecraftRef.current) {
        spacecraftRef.current.position.set(x, y, z);
        spacecraftRef.current.lookAt(0, 0, 0);
      }
  
      camera.position.set(x + 5, y + 2, z + 5);
      camera.lookAt(0, 0, 0);
    });
  
    return (
      <group ref={spacecraftRef}>
        <mesh>
          <coneGeometry args={[0.5, 2, 32]} />
          <meshStandardMaterial color="#cccccc" />
        </mesh>
        <mesh position={[0, -1, 0]}>
            <boxGeometry args={[0.8,0.2,0.8]}/>
            <meshStandardMaterial color='#ff0000' />
        </mesh>
      </group>
    );
  };

const SolarFlyby = () => {
  return (
    <div className="solar-flyby-container">
      <Canvas>
        <ambientLight intensity={0.2} />
        <Stars />
        <Sun />
        <Planet />
        <Spacecraft />
      </Canvas>
      <div className="overlay">
        <h1>Solar Fly-by</h1>
        <p>A mission to explore the sun and its planetary system.</p>
      </div>
    </div>
  );
};

export default SolarFlyby;
