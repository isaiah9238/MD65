import React, { useState, useEffect, useRef, useCallback } from 'react';
import './LightShow.css';

const GRID_SIZE = 10;
const LIGHT_SIZE = 30;
const GAP_SIZE = 5;

const LightShow: React.FC = () => {
  const [lights, setLights] = useState<boolean[][]>(() =>
    Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(false))
  );
  const [animation, setAnimation] = useState<string>('random');
  const animationFrameId = useRef<number | null>(null);
  const lastUpdateTime = useRef<number>(0);
  const animationSpeed = useRef<number>(100); // ms between updates

  const clearGrid = useCallback(() => {
    setLights(Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(false)));
  }, []);

  const stopAnimation = () => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }
  };

  const handleButtonClick = (newAnimation: string) => {
    stopAnimation();
    if (newAnimation === 'clear') {
      setAnimation("");
      clearGrid();
      return;
    }
    if (newAnimation === 'pause') {
      setAnimation('pause');
      return;
    }
    setAnimation(newAnimation);
  };

  useEffect(() => {
    if (animation && animation !== 'pause') {
        const animate = (time: number) => {
            if (time - lastUpdateTime.current > animationSpeed.current) {
                lastUpdateTime.current = time;

                setLights(prevLights => {
                    const newLights = prevLights.map(row => [...row]);

                    switch (animation) {
                        case 'random': {
                            for (let i = 0; i < GRID_SIZE; i++) {
                                for (let j = 0; j < GRID_SIZE; j++) {
                                    newLights[i][j] = Math.random() > 0.5;
                                }
                            }
                            animationSpeed.current = 200;
                            break;
                        }

                        case 'wave': {
                            const waveTime = time / 500;
                            for (let i = 0; i < GRID_SIZE; i++) {
                                for (let j = 0; j < GRID_SIZE; j++) {
                                    const val = Math.sin(j * 0.5 + waveTime) + Math.cos(i * 0.5 + waveTime);
                                    newLights[i][j] = val > 1;
                                }
                            }
                             animationSpeed.current = 50;
                            break;
                        }

                        case 'pulse': {
                            const pulseTime = time / 500;
                            const brightness = (Math.sin(pulseTime) + 1) / 2 > 0.5;
                            for (let i = 0; i < GRID_SIZE; i++) {
                                for (let j = 0; j < GRID_SIZE; j++) {
                                    newLights[i][j] = brightness;
                                }
                            }
                            animationSpeed.current = 50;
                            break;
                        }

                        case 'rain': {
                             for (let i = GRID_SIZE - 1; i > 0; i--) {
                              for (let j = 0; j < GRID_SIZE; j++) {
                                newLights[i][j] = newLights[i - 1][j];
                              }
                            }
                            for (let j = 0; j < GRID_SIZE; j++) {
                                newLights[0][j] = Math.random() > 0.8;
                            }
                            animationSpeed.current = 100;
                            break;
                        }

                        default:
                            break;
                    }
                    return newLights;
                });
            }
            animationFrameId.current = requestAnimationFrame(animate);
        };

        animationFrameId.current = requestAnimationFrame(animate);

    } else {
      stopAnimation();
    }

    return stopAnimation;
  }, [animation]);

  return (
    <div className="light-show-page">
      <div className="light-show-container">
        <h1 className="title-glow">Light Show</h1>
        <div className="controls">
          <button
            className={animation === 'random' ? 'active' : ''}
            onClick={() => handleButtonClick('random')}
          >
            RANDOM
          </button>
          <button
            className={animation === 'wave' ? 'active' : ''}
            onClick={() => handleButtonClick('wave')}
          >
            WAVE
          </button>
          <button
            className={animation === 'pulse' ? 'active' : ''}
            onClick={() => handleButtonClick('pulse')}
          >
            PULSE
          </button>
          <button
            className={animation === 'rain' ? 'active' : ''}
            onClick={() => handleButtonClick('rain')}
          >
            RAIN
          </button>
          <button
            className={animation === 'pause' ? 'active' : ''}
            onClick={() => handleButtonClick('pause')}
          >
            PAUSE
          </button>
          <button onClick={() => handleButtonClick('clear')}>CLEAR</button>
        </div>
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, ${LIGHT_SIZE}px)`,
            gap: `${GAP_SIZE}px`,
            padding: `${GAP_SIZE * 2}px`,
            backgroundColor: '#000',
            border: '2px solid #333',
            borderRadius: '10px',
          }}
        >
          {lights.map((row, rowIndex) =>
            row.map((isOn, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`light ${isOn ? 'on' : ''}`}
                style={{
                  width: `${LIGHT_SIZE}px`,
                  height: `${LIGHT_SIZE}px`,
                }}
              ></div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default LightShow;
