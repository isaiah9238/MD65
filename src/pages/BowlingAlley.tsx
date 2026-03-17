import { Physics, usePlane, useSphere, useCylinder, useBox } from '@react-three/cannon';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Plane as DreiPlane } from '@react-three/drei';
import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import BitmapText from './BitmapText';
import Animal from './Animal';

interface PlaneProps {
    [key: string]: any;
}

function Ground(props: PlaneProps) {
  const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }))
  return (
    <mesh ref={ref as any} receiveShadow>
      <planeGeometry args={[1000, 1000]} />
      <meshStandardMaterial color="#f0f0f0" />
    </mesh>
  )
}

function Lane() {
    const [gutterLeftRef] = useBox(() => ({
        mass: 0,
        position: [-9.5, 0.5, -20],
        args: [1, 1, 60],
      }));
    
      const [gutterRightRef] = useBox(() => ({
        mass: 0,
        position: [9.5, 0.5, -20],
        args: [1, 1, 60],
      }));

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
      <mesh ref={gutterLeftRef as any}>
        <boxGeometry args={[1, 1, 60]} />
        <meshStandardMaterial color="#221111" />
      </mesh>
      <mesh ref={gutterRightRef as any}>
        <boxGeometry args={[1, 1, 60]} />
        <meshStandardMaterial color="#221111" />
      </mesh>
    </group>
  );
}

interface BallProps {
    onBallReset: () => void;
}

function Ball({ onBallReset }: BallProps) {
    const { camera } = useThree();
    const [ref, api] = useSphere(() => ({ mass: 1, position: [0, 1, 20] }));
    const [thrown, setThrown] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const [initialMousePos, setInitialMousePos] = useState<{ x: number, y: number } | null>(null);
    const currentPosition = new THREE.Vector3();

    interface MouseEvent {
        clientX: number;
        clientY: number;
    }
  
    const handleMouseDown = (e: MouseEvent) => {
        if (thrown) return;
        const { clientX, clientY } = e;
        setInitialMousePos({ x: clientX, y: clientY });
        setIsDragging(true);
        document.body.style.cursor = 'grabbing';
      };
    
      const handleMouseUp = (e: MouseEvent) => {
        if (isDragging && initialMousePos) {
          const { clientX, clientY } = e;
          const deltaX = clientX - initialMousePos.x;
          const deltaY = clientY - initialMousePos.y;
          api.applyImpulse([deltaX * 0.1, 0, -deltaY * 0.2], [0, 0, 0]);
          setThrown(true);
        }
        setIsDragging(false);
        document.body.style.cursor = 'auto';
      };

      const handleMouseMove = (e: MouseEvent) => {
        if (isDragging) {
            const { clientX, clientY } = e;
            const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1);
            const raycaster = new THREE.Raycaster();
            const mouse = new THREE.Vector2();
            mouse.x = (clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(clientY / window.innerHeight) * 2 + 1;
            raycaster.setFromCamera(mouse, camera);
            const intersection = new THREE.Vector3();
            raycaster.ray.intersectPlane(plane, intersection);
            api.position.set(intersection.x, 1, intersection.z);
          }
      }

    const pos = useRef([0, 0, 0]);
    useEffect(() => api.position.subscribe(v => pos.current = v), [api]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (thrown) return;

            (ref.current as THREE.Mesh).getWorldPosition(currentPosition);

            if (e.key === 'ArrowLeft') {
                api.position.set(currentPosition.x - 0.5, 1, 20);
            }
            if (e.key === 'ArrowRight') {
                api.position.set(currentPosition.x + 0.5, 1, 20);
            }
            if (e.key === ' ') {
                api.applyImpulse([0, 0, -20], [0, 0, 0]);
                setThrown(true);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [api, thrown, ref, currentPosition]);

    useFrame(() => {
        const mesh = ref.current as THREE.Mesh;
      if (mesh.position.z < -35) {
        api.position.set(0, 1, 20);
        api.velocity.set(0, 0, 0);
        api.angularVelocity.set(0, 0, 0);
        setThrown(false);
        if (onBallReset) onBallReset();
      }
    });
  
    return (
      <mesh 
        ref={ref as any} 
        castShadow 
        onPointerDown={handleMouseDown}
        onPointerUp={handleMouseUp}
        onPointerMove={handleMouseMove}
        onPointerOut={() => {
            if (isDragging && initialMousePos) handleMouseUp({ clientX: initialMousePos.x, clientY: initialMousePos.y });
        }}
        onPointerEnter={() => { if (!isDragging && !thrown) document.body.style.cursor = 'grab'; }}
        onPointerLeave={() => { if (!isDragging) document.body.style.cursor = 'auto'; }}
      >
        <sphereGeometry args={[1, 32, 32]} />
        <meshStandardMaterial color="gold" metalness={0.5} />
      </mesh>
    );
  }

interface PinProps {
    id: number;
    position: [number, number, number];
    onFall: (id: number) => void;
    isDown: boolean;
}

function Pin({ id, position, onFall, isDown }: PinProps) {
    const [ref] = useCylinder(() => ({ mass: 0.1, position }));
  
    useFrame(() => {
      const angle = (ref.current as THREE.Mesh).rotation.x;
      if (!isDown && Math.abs(angle) > 1) {
        onFall(id);
      }
    });
  
    return (
      <mesh ref={ref as any} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 2, 32]} />
        <meshStandardMaterial color="white" />
      </mesh>
    );
  }

interface PinState {
    id: number;
    position: [number, number, number];
    isDown: boolean;
}

function BowlingAlley() {
  const [score, setScore] = useState(0);

  const pinPositions: [number, number, number][] = [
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

  const [pins, setPins] = useState<PinState[]>(() => pinPositions.map((position, i) => ({
    id: i,
    position,
    isDown: false,
  })));

  const handlePinFall = (pinId: number) => {
    setPins(prevPins => {
        const newPins = prevPins.map(pin =>
          pin.id === pinId ? { ...pin, isDown: true } : pin
        );
        const fallenPins = newPins.filter(p => p.isDown).length;
        setScore(fallenPins);
        return newPins;
    });
  };
  
  const [showAnimal, setShowAnimal] = useState(false);

  const handleBallReset = () => {
      setShowAnimal(true);
  }

  const resetPins = () => {
    setScore(0);
    setPins(pinPositions.map((position, i) => ({
        id: i,
        position,
        isDown: false,
      })));
    setShowAnimal(false);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', position: 'relative', backgroundColor: 'black' }}>
        <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 1, color: 'white', fontFamily: 'monospace' }}>
            <p>Click and drag to throw the ball.</p>
            <p>Use the arrow keys to move the ball.</p>
            <p>Press the spacebar to throw.</p>
        </div>
        <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 1 }}>
            <BitmapText text={`Score: ${score}`} />
        </div>
        <button onClick={resetPins} style={{ position: 'absolute', top: 60, right: 20, zIndex: 1, padding: '10px 20px' }}>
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
          <Ball onBallReset={handleBallReset} />
          {pins.map(pin => (
            <Pin key={pin.id} id={pin.id} position={pin.position} onFall={handlePinFall} isDown={pin.isDown} />
          ))}
          {showAnimal && <Animal fallenPins={pins.filter(p => p.isDown)} setPins={setPins} />}
        </Physics>
      </Canvas>
    </div>
  );
}

export default BowlingAlley;
