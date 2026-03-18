import { Physics, usePlane, useSphere, useCylinder, useBox } from '@react-three/cannon';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Plane as DreiPlane } from '@react-three/drei';
import { useState, useEffect, useRef, RefObject } from 'react';
import * as THREE from 'three';
import Animal from './Animal';
import Scoreboard from '../components/Scoreboard';

interface PlaneProps {
    [key: string]: unknown;
}

function Ground(props: PlaneProps) {
  const [ref] = usePlane(() => ({ rotation: [-Math.PI / 2, 0, 0], ...props }))
  return (
    <mesh ref={ref as RefObject<THREE.Mesh>} receiveShadow>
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
      <mesh ref={gutterLeftRef as RefObject<THREE.Mesh>}>
        <boxGeometry args={[1, 1, 60]} />
        <meshStandardMaterial color="#221111" />
      </mesh>
      <mesh ref={gutterRightRef as RefObject<THREE.Mesh>}>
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
        const currentPosition = new THREE.Vector3();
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
    }, [api, thrown, ref]);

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
        ref={ref as RefObject<THREE.Mesh>} 
        castShadow 
        onPointerDown={handleMouseDown as (event: React.PointerEvent<THREE.Mesh>) => void}
        onPointerUp={handleMouseUp as (event: React.PointerEvent<THREE.Mesh>) => void}
        onPointerMove={handleMouseMove as (event: React.PointerEvent<THREE.Mesh>) => void}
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
      <mesh ref={ref as RefObject<THREE.Mesh>} castShadow>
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

interface Frame {
    rolls: (number | string)[];
    score: number | null;
  }
  
  interface GameState {
    scores: Frame[];
    totalScore: number;
    currentFrame: number;
    roll: number;
    pinsDown: number;
  }

function BowlingAlley() {
    const initialGameState: GameState = {
        scores: Array(10).fill(null).map(() => ({ rolls: [], score: null })),
        totalScore: 0,
        currentFrame: 0,
        roll: 0,
        pinsDown: 0,
      };

  const [gameState, setGameState] = useState<GameState>(initialGameState);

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
        setGameState(prev => ({ ...prev, pinsDown: fallenPins }));
        return newPins;
    });
  };
  
  const [showAnimal, setShowAnimal] = useState(false);

  const handleBallReset = () => {
    const { currentFrame, roll, pinsDown } = gameState;
    const newScores = [...gameState.scores];
    const newTotalScore = gameState.totalScore;
    let newCurrentFrame = currentFrame;
    let newRoll = roll;

    const pinsKnockedDown = pinsDown - (newScores[currentFrame]?.rolls[0] || 0);

    newScores[currentFrame].rolls[newRoll] = pinsKnockedDown;

    if (currentFrame < 9) {
        if (newRoll === 0 && pinsKnockedDown === 10) { // Strike
            newScores[currentFrame].rolls[0] = 'X';
            newCurrentFrame++;
            newRoll = 0;
        } else if (newRoll === 1) {
            const firstRoll = newScores[currentFrame].rolls[0] as number;
            if (firstRoll + pinsKnockedDown === 10) { // Spare
                newScores[currentFrame].rolls[1] = '/';
            }    
            newCurrentFrame++;
            newRoll = 0;
        } else {
            newRoll++;
        }
    } else { // 10th frame
        if (newRoll === 0) {
            if (pinsKnockedDown === 10) newScores[currentFrame].rolls[0] = 'X';
            newRoll++;
        } else if (newRoll === 1) {
            const firstRoll = newScores[currentFrame].rolls[0] as number;
            if (firstRoll === 10) { // previous was a strike
                if (pinsKnockedDown === 10) newScores[currentFrame].rolls[1] = 'X';
                else newScores[currentFrame].rolls[1] = pinsKnockedDown;
            } else if (firstRoll + pinsKnockedDown === 10) { // Spare
                newScores[currentFrame].rolls[1] = '/';
            }
            newRoll++;
        } else { // third roll
            newScores[currentFrame].rolls[2] = pinsKnockedDown;
            newCurrentFrame++; // End of game
        }

        if (newScores[currentFrame].rolls[0] !== 'X' && newScores[currentFrame].rolls[0] + (newScores[currentFrame].rolls[1] || 0) < 10) {
            newCurrentFrame++; // End of game
        }
    }

    // Calculate scores
    let totalScore = 0;
    for (let i = 0; i < 10; i++) {
        const frame = newScores[i];
        let frameScore: number | null = null;

        if (frame.rolls.length > 0) {
            if (i < 9) {
                if (frame.rolls[0] === 'X') { // Strike
                    const nextFrame = newScores[i+1];
                    if(nextFrame && nextFrame.rolls.length > 0) {
                        if (nextFrame.rolls[0] === 'X') {
                            const nextNextFrame = newScores[i+2];
                            if (nextNextFrame && nextNextFrame.rolls.length > 0) {
                                frameScore = 10 + 10 + (nextNextFrame.rolls[0] as number);
                            }
                        } else if (nextFrame.rolls.length > 1) {
                            frameScore = 10 + (nextFrame.rolls[0] as number) + (nextFrame.rolls[1] as number);
                        }
                    }
                } else if (frame.rolls[1] === '/') { // Spare
                    const nextFrame = newScores[i+1];
                    if(nextFrame && nextFrame.rolls.length > 0) {
                        frameScore = 10 + (nextFrame.rolls[0] as number);
                    }
                } else if (frame.rolls.length === 2) {
                    frameScore = (frame.rolls[0] as number) + (frame.rolls[1] as number);
                }
            } else { // 10th frame
                let lastFrameScore = 0;
                if(frame.rolls[0] === 'X') lastFrameScore += 10;
                else lastFrameScore += frame.rolls[0] as number;

                if(frame.rolls[1] === 'X') lastFrameScore += 10;
                else if (frame.rolls[1] === '/') lastFrameScore += 10 - (frame.rolls[0] as number);
                else lastFrameScore += frame.rolls[1] as number;

                if(frame.rolls[2]) lastFrameScore += frame.rolls[2] as number;

                frameScore = lastFrameScore;
            }
        }
        if(frameScore !== null) {
            totalScore += frameScore;
            newScores[i].score = totalScore;
        } 
    }

    setGameState({
        scores: newScores,
        totalScore: newTotalScore,
        currentFrame: newCurrentFrame,
        roll: newRoll,
        pinsDown: 0,
    });

    if (newCurrentFrame < 10) {
        resetPinsForNewRoll();
    } else {
        setShowAnimal(true);
    }
  }

  const resetPinsForNewRoll = () => {
    if (gameState.roll === 0) {
        setPins(pinPositions.map((position, i) => ({ id: i, position, isDown: false })));
    }
  }

  const resetGame = () => {
    setGameState(initialGameState);
    setPins(pinPositions.map((position, i) => ({ id: i, position, isDown: false })));
    setShowAnimal(false);
  };

  return (
    <div style={{ height: '100vh', width: '100vw', position: 'relative', backgroundColor: 'black' }}>
        <div style={{ position: 'absolute', top: 20, left: 20, zIndex: 1, color: 'white', fontFamily: 'monospace' }}>
            <p>Click and drag to throw the ball.</p>
            <p>Use the arrow keys to move the ball.</p>
            <p>Press the spacebar to throw.</p>
        </div>
        <div style={{ position: 'absolute', top: 20, right: 20, zIndex: 1, width: 'calc(100% - 40px)', maxWidth: '800px' }}>
            <Scoreboard scores={gameState.scores} totalScore={gameState.totalScore} />
        </div>
        <button onClick={resetGame} style={{ position: 'absolute', top: 120, right: 20, zIndex: 1, padding: '10px 20px' }}>
            New Game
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
          {showAnimal && <Animal fallenPins={pins.filter(p => p.isDown)} />}
        </Physics>
      </Canvas>
    </div>
  );
}

export default BowlingAlley;
