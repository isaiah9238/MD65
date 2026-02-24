import React, { useRef, useEffect, useState, useCallback } from 'react';
import './OpposingWaves.css';

const CANVAS_WIDTH = 1000;
const CANVAS_HEIGHT = 600;

const OpposingWaves: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const startTime = useRef<number | null>(null);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    const ctx = canvas.getContext('2d');
    if(!ctx) return;

    const draw = () => {
        if (!canvas) return;
        if (!ctx) return;

        if (startTime.current === null) {
          startTime.current = Date.now();
        }
        const time = (Date.now() - startTime.current) / 1000;

        // This creates the "Trail" effect
        // 0.2 opacity means 80% of the previous frame stays visible for a split second
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)'; 
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.strokeStyle = 'rgba(0, 255, 0, 0.2)';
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

        ctx.strokeStyle = '#00ff00';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH / 2, 0);
        ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, CANVAS_HEIGHT / 2);
        ctx.lineTo(CANVAS_WIDTH, CANVAS_HEIGHT / 2);
        ctx.stroke();

        const frequency = 0.01;
        const amplitude = 100;

        ctx.strokeStyle = '#fff01f';
        ctx.beginPath();
        for (let x = 0; x < CANVAS_WIDTH; x++) {
          const y = CANVAS_HEIGHT / 2 - Math.sin((x - CANVAS_WIDTH / 2) * frequency + time * speed) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        ctx.beginPath();
        for (let x = 0; x < CANVAS_WIDTH; x++) {
          const y = CANVAS_HEIGHT / 2 - Math.sin((x - CANVAS_WIDTH / 2) * frequency - time * speed) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        ctx.strokeStyle = '#00ffff';
        ctx.beginPath();
        for (let x = 0; x < CANVAS_WIDTH; x++) {
          const y = CANVAS_HEIGHT / 2 - Math.cos((x - CANVAS_WIDTH / 2) * frequency + time * speed) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        ctx.strokeStyle = '#00e5ff';
        ctx.beginPath();
        for (let x = 0; x < CANVAS_WIDTH; x++) {
          const y = CANVAS_HEIGHT / 2 - Math.cos((x - CANVAS_WIDTH / 2) * frequency - time * speed) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();

        
        ctx.stroke();
        // This represents the "Superposition" of all waves combined
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 4; // Thicker so it stands out
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'white';
        ctx.beginPath();
        for (let x = 0; x < CANVAS_WIDTH; x++) {
          const xOffset = x - CANVAS_WIDTH / 2;
          // We calculate the Y for each wave at this specific X point
          const s1 = Math.sin(xOffset * frequency + time * speed);
          const s2 = Math.sin(xOffset * frequency - time * speed);
          const c1 = Math.cos(xOffset * frequency + time * speed);
          const c2 = Math.cos(xOffset * frequency - time * speed);
          // Sum them up
          const totalY = s1 + s2 + c1 + c2;
          // Map it to the screen coordinates
          const y = CANVAS_HEIGHT / 2 - totalY * amplitude;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
        ctx.shadowBlur = 0;

        animationFrameId.current = requestAnimationFrame(draw);
      }

    animationFrameId.current = requestAnimationFrame(draw);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [speed]);

  const handleRecord = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (isRecording) {
      mediaRecorder.current?.stop();
      setIsRecording(false);
    } else {
      const stream = canvas.captureStream(30); // 30 fps
      const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' });
      mediaRecorder.current = recorder;
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setIsRecording(true);
    }
  };

  return (
    <div className="opposing-waves-page">
        <div className="opposing-waves-container">
            <h1 className="title-green-glow">Opposing Waves</h1>
            <canvas ref={canvasRef} />
            <div className="controls">
  <button className="record-button" onClick={handleRecord}>
    {isRecording ? 'Stop Recording' : 'Record'}
  </button>
  
  <div className="speed-control">
    <label>Wave Speed: {speed.toFixed(1)}x</label>
      <input 
        type="range" 
        min="0.1" 
        max="5" 
        step="0.1" 
        value={speed} 
        onChange={(e) => setSpeed(parseFloat(e.target.value))} 
      />
    </div>
  </div>
            {videoUrl && (
                <div className="video-container">
                    <video src={videoUrl} controls />
                    <a href={videoUrl} download="opposing-waves.webm">
                        Download Video
                    </a>
                </div>
            )}
        </div>
    </div>
  );
};

export default OpposingWaves;
