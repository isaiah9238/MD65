import React, { useRef, useEffect } from 'react';
import './FactorialSpiral.css';

const FactorialSpiral: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const factorial = (n: number): number => {
    if (n === 0 || n === 1) {
      return 1;
    }
    return n * factorial(n - 1);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;
        let angle = 0;
        let scale = 0.1;

        ctx.clearRect(0, 0, width, height);
        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 1;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ff00';

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);

        for (let i = 1; i < 8; i++) {
          const fact = factorial(i);
          const x = centerX + Math.cos(angle) * fact * scale;
          const y = centerY + Math.sin(angle) * fact * scale;
          ctx.lineTo(x, y);
          angle += (Math.PI / 180) * 88.88;
        }

        ctx.stroke();
      }
    }
  }, []);

  return (
    <div className="factorial-spiral-container">
      <h1 className="title">Factorial Spiral</h1>
      <canvas ref={canvasRef} width="600" height="600"></canvas>
    </div>
  );
};

export default FactorialSpiral;
