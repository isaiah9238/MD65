import React, { useRef, useEffect } from 'react';
import './LightShow.css';

const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 1000;

const AlternatingSineWaves: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const startTime = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
        if (startTime.current === null) {
            startTime.current = Date.now();
        }

        const time = (Date.now() - startTime.current) / 1000;

        ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // Draw grid lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.lineWidth = 1;
        const gridSize = 50;
        for (let x = 0; x < CANVAS_WIDTH; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, CANVAS_HEIGHT);
            ctx.stroke();
        }
        for (let y = 0; y < CANVAS_HEIGHT; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(CANVAS_WIDTH, y);
            ctx.stroke();
        }

        ctx.strokeStyle = 'white';
        ctx.lineWidth = 2;

        // Draw vertical line
        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH / 2, 0);
        ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
        ctx.stroke();

        // Draw horizontal line
        ctx.beginPath();
        ctx.moveTo(0, CANVAS_HEIGHT / 2);
        ctx.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT / 2);
        ctx.stroke();

        ctx.beginPath();

        const frequency = 0.01;
        const amplitude = 100;
        const speed = 1;

        for (let x = 0; x < CANVAS_WIDTH; x++) {
          const y = CANVAS_HEIGHT / 2 + Math.sin(x * frequency + time * speed) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        ctx.beginPath();
        for (let x = 0; x < CANVAS_WIDTH; x++) {
          const y = CANVAS_HEIGHT / 2 + Math.sin(x * frequency - time * speed) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        animationFrameId.current = requestAnimationFrame(draw);
      }

    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    animationFrameId.current = requestAnimationFrame(draw);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  return (
    <div className="light-show-container">
      <h1 className="title">Alternating Sine Waves</h1>
      <p className="message">Go right</p>
      <canvas ref={canvasRef} />
      <div className="keyboard">
        <button>&larr;</button>
        <button>&uarr;</button>
        <button>&darr;</button>
        <button>&rarr;</button>
      </div>
    </div>
  );
};

export default AlternatingSineWaves;
