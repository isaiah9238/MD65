import { Physics, usePlane, useSphere, useCylinder } from '@react-three/cannon';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Plane as DreiPlane } from '@react-three/drei';
import { useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import BitmapText from './BitmapText';

function Ground(props) {
  const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }))
  return (
    <mesh ref={ref} receiveShadow>
      <planeGeometry args={[1000, 1000]} />
      <meshStandardMaterial color="#f0f0f0" />
    </mesh>
  )
}

function Lane() {
  return (
    <group>
      <DreiPlane rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 100]} />
        <meshStandardMaterial color="#402020" />
      </DreiPlane>
      <DreiPlane rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -20]}>
        <planeGeometry args={[18, 60]} />
        <meshStandardMaterial color="#603030" />
      </DreiPlane>
    </group>
  );
}

function Ball({ setScore, setPinsDown }) {
  const [ref, api] = useSphere(() => ({ mass: 1, position: [0, 1, 20] }));

  const handleClick = () => {
    api.applyImpulse([0, 0, -40], [0, 0, 0]);
  };

  useFrame(({ clock }) => {
    if (ref.current.position.z < -35) {
      api.position.set(0, 1, 20);
      api.velocity.set(0, 0, 0);
      api.angularVelocity.set(0, 0, 0);
      setScore(0);
      setPinsDown(0);
    }
  });

  return (
    <mesh ref={ref} castShadow onClick={handleClick}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="black" />
    </mesh>
  );
}

function Pin({ position, setPinsDown }) {
  const [ref, api] = useCylinder(() => ({ mass: 0.1, position }));
  const [isDown, setIsDown] = useState(false);

  useFrame(() => {
    const angle = ref.current.rotation.x;
    if (Math.abs(angle) > 1 && !isDown) {
      setIsDown(true);
      setPinsDown(s => s + 1);
    }
  });

  return (
    <mesh ref={ref} castShadow>
      <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
      <meshStandardMaterial color="white" />
    </mesh>
  );
}

function BowlingAlley() {
  const [score, setScore] = useState(0);
  const [pinsDown, setPinsDown] = useState(0);
  const [pins, setPins] = useState([]);

  const pinPositions = [
    [0, 1, -10],
    [-1.5, 1, -12],
    [1.5, 1, -12],
    [-3, 1, -14],
    [0, 1, -14],
    [3, 1, -14],
    [-4.5, 1, -16],
    [-1.5, 1, -16],
    [1.5, 1, -16],
    [4.5, 1, -16],
  ];

  useEffect(() => {
    setScore(pinsDown);
  }, [pinsDown]);

  useEffect(() => {
    const newPins = pinPositions.map((position, i) => (
      <Pin key={i} position={position} setPinsDown={setPinsDown} />
    ));
    setPins(newPins);
  }, []);

  const resetPins = () => {
    setScore(0);
    setPinsDown(0);
    const newPins = pinPositions.map((position, i) => (
        <Pin key={i} position={position} setPinsDown={setPinsDown} />
      ));
      setPins(newPins);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', position: 'relative', backgroundColor: 'black' }}>
        <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 1 }}>
            <BitmapText text={`Score: ${score}`} />
        </div>
        <button onClick={resetPins} style={{ position: 'absolute', top: 20, right: 20, zIndex: 1, padding: '10px 20px' }}>
            Reset Pins
        </button>
      <Canvas shadows>
        <OrbitControls />
        <Stars />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 15, 10]} angle={0.3} castShadow />
        <Physics>
          <Ground />
          <Lane />
          <Ball setScore={setScore} setPinsDown={setPinsDown} />
          {pins}
        </Physics>
      </Canvas>
    </div>
  );
}

export default BowlingAlley;