import React, { useEffect, useRef, useState } from 'react';
import './PolygonGenerator.css';

const PolygonGenerator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const animationFrameId = useRef<number | null>(null);
  const [sides, setSides] = useState(3); // State for number of sides

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    
    // We only need to track rotation now. 
    // Radius will be calculated based on this value inside the loop.
    let rotation = 0;
    let radius = 20; 

    ctx.strokeStyle = '#00ff00';
    // ... rest of your setup
    ctx.lineWidth = 1;
    ctx.shadowBlur = 5;
    ctx.shadowColor = '#00ff00';

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 1. Increment rotation (12 degrees per frame converted to radians)
      const rotationStep = (Math.PI / 180) * 12;
      rotation += rotationStep;

      // 2. Calculate radius based on rotation
      // Every 2*PI (360 deg), radius increases by 10
      radius = 20 + (rotation / (Math.PI * 2)) * 10;

      // 3. Reset logic: If radius hits 400, reset rotation to start over
      if (radius > 400) {
        rotation = 0;
        radius = 20;
      }

      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        // The angle for each vertex includes the current rotation
        const angle = ((i / sides) * Math.PI * 2) + rotation;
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

      animationFrameId.current = requestAnimationFrame(draw);
    };

    // Stop any previous animation frame
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
    }
    draw();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [sides]); // Rerun effect if sides changes

  const handleRecord = () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      const stream = canvasRef.current?.captureStream(30); // 30 fps
      mediaRecorderRef.current = new MediaRecorder(stream!, {
        mimeType: 'video/webm;codecs=vp9'
      });

      chunksRef.current = [];
      mediaRecorderRef.current.ondataavailable = (e) => chunksRef.current.push(e.data);

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `PolygonGenerator_${Date.now()}.webm`;
        link.click();
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  return (
    <div>
      <div className="polygon-generator-container">
        <h1 className="title">Polygon Generator</h1>
        <div className="controls">
          <label htmlFor="sides-slider">Sides: {sides}</label>
          <input
            id="sides-slider"
            type="range"
            min="3"
            max="50"
            value={sides}
            onChange={(e) => setSides(Number(e.target.value))}
            className="slider"
          />
        </div>
        <canvas ref={canvasRef} width="800" height="800"></canvas>
      </div>
      <button onClick={handleRecord} className="record-button">
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>
    </div>
  );
};

export default PolygonGenerator;
