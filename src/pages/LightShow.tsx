import React, { useState, useEffect, useCallback } from 'react';
import './LightShow.css';

const GRID_SIZE = 10;

// Animation patterns
const PATTERNS = {
  RANDOM: 'Random',
  WAVE: 'Wave',
  PULSE: 'Pulse',
  RAIN: 'Rain',
};

const LightShow: React.FC = () => {
  const [lights, setLights] = useState<boolean[][]>(
    Array(GRID_SIZE).fill(Array(GRID_SIZE).fill(false))
  );
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [pattern, setPattern] = useState<string>(PATTERNS.RANDOM);
  const [step, setStep] = useState<number>(0);

  const clearLights = () => {
    setLights(Array(GRID_SIZE).fill(Array(GRID_SIZE).fill(false)));
  };

  const animate = useCallback(() => {
    setStep(prev => prev + 1);

    switch (pattern) {
      case PATTERNS.WAVE:
        setLights(prev => {
          const newLights = prev.map(row => [...row]);
          const wavePosition = step % (GRID_SIZE * 2);
          for (let i = 0; i < GRID_SIZE; i++) {
            for (let j = 0; j < GRID_SIZE; j++) {
              newLights[i][j] = (i + j) % GRID_SIZE === wavePosition % GRID_SIZE;
            }
          }
          return newLights;
        });
        break;

      case PATTERNS.PULSE:
        setLights(prev => {
          const newLights = prev.map(row => [...row]);
          const pulseState = Math.floor(step / 2) % 2 === 0;
          for (let i = 0; i < GRID_SIZE; i++) {
            for (let j = 0; j < GRID_SIZE; j++) {
              newLights[i][j] = pulseState;
            }
          }
          return newLights;
        });
        break;

      case PATTERNS.RAIN:
        setLights(prev => {
          const newLights = prev.map(row => [...row]);
          // Shift all rows down
          for (let i = GRID_SIZE - 1; i > 0; i--) {
            for (let j = 0; j < GRID_SIZE; j++) {
              newLights[i][j] = newLights[i - 1][j];
            }
          }
          // Add new "raindrops" at the top
          for (let j = 0; j < GRID_SIZE; j++) {
            newLights[0][j] = Math.random() < 0.1;
          }
          return newLights;
        });
        break;

      case PATTERNS.RANDOM:
      default:
        setLights(prevLights => {
          const newLights = prevLights.map(row => [...row]);
          const randomRow = Math.floor(Math.random() * GRID_SIZE);
          const randomCol = Math.floor(Math.random() * GRID_SIZE);
          newLights[randomRow][randomCol] = !newLights[randomRow][randomCol];
          return newLights;
        });
        break;
    }
  }, [pattern, step]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(animate, 100);

    return () => clearInterval(interval);
  }, [isRunning, animate]);

  const handlePatternChange = (newPattern: string) => {
    setPattern(newPattern);
    setStep(0);
    clearLights();
  };

  return (
    <div className="light-show-container">
      <h1 className="title">Light Show</h1>
      <div className="controls">
        {Object.values(PATTERNS).map(p => (
          <button
            key={p}
            onClick={() => handlePatternChange(p)}
            className={`control-button ${pattern === p ? 'active' : ''}`}>
            {p}
          </button>
        ))}
        <button onClick={() => setIsRunning(prev => !prev)} className="control-button">
          {isRunning ? 'Pause' : 'Play'}
        </button>
        <button onClick={clearLights} className="control-button">
          Clear
        </button>
      </div>
      <div className="grid">
        {lights.map((row, rowIndex) => (
          <div key={rowIndex} className="row">
            {row.map((isOn, colIndex) => (
              <div
                key={colIndex}
                className={`light ${isOn ? 'on' : ''}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default LightShow;
