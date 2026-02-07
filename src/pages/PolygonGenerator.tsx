import React, { useEffect, useRef } from 'react';
import './PolygonGenerator.css';

const PolygonGenerator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        let radius = 20;

        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 1;
        ctx.clearRect(0, 0, canvas.width, canvas.height);


        for (let sides = 3; sides <= 50; sides++) {
          radius += 5;
          ctx.beginPath();
          for (let i = 0; i < sides; i++) {
            const angle = (i / sides) * Math.PI * 2;
            const x = centerX + Math.cos(angle) * radius;
            const y = centerY + Math.sin(angle) * radius;
            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
    }
  }, []);

  return (
    <div className="polygon-generator-container">
      <h1 className="title">Polygons from 3 to 50 sides</h1>
      <canvas ref={canvasRef} width="800" height="800"></canvas>
    </div>
  );
};

export default PolygonGenerator;
