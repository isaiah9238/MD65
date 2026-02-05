import React, { useState, useEffect } from 'react';
import './LightShow.css';

const GRID_SIZE = 10;

const LightShow: React.FC = () => {
  const [lights, setLights] = useState<boolean[][]>(
    Array(GRID_SIZE).fill(Array(GRID_SIZE).fill(false))
  );
  const [isRunning, setIsRunning] = useState<boolean>(true);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setLights(prevLights => {
        const newLights = prevLights.map(row => [...row]);
        const randomRow = Math.floor(Math.random() * GRID_SIZE);
        const randomCol = Math.floor(Math.random() * GRID_SIZE);
        newLights[randomRow][randomCol] = !newLights[randomRow][randomCol];
        return newLights;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isRunning]);

  const toggleRunning = () => {
    setIsRunning(prev => !prev);
  };

  return (
    <div className="light-show-container">
      <h1 className="title">Light Show</h1>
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
      <button onClick={toggleRunning} className="control-button">
        {isRunning ? 'Pause' : 'Play'}
      </button>
    </div>
  );
};

export default LightShow;
