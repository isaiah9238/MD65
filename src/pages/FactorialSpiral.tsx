import React, { useRef, useEffect, useState } from 'react';
import './FactorialSpiral.css';

const factorial = (n: number): number => {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
};

const FactorialSpiral: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const scale = 0.1;
    let angle = 0;
    let i = 1;

    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 1;
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#00ff00';

    const draw = () => {
      if (i < 8) {
        const fact = factorial(i);
        const x = centerX + Math.cos(angle) * fact * scale;
        const y = centerY + Math.sin(angle) * fact * scale;
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);

        angle += (Math.PI / 180) * 88.88;
        i++;
        animationFrameId.current = requestAnimationFrame(draw);
      } else {
        i = 1;
        angle = 0;
        ctx.clearRect(0, 0, width, height);
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        animationFrameId.current = requestAnimationFrame(draw);
      }
    };

    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    draw();

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, []);

  const handleRecord = () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      const stream = canvasRef.current?.captureStream(60);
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
        link.download = `FactorialSpiral_${Date.now()}.webm`;
        link.click();
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  return (
    <div>
      <div className="factorial-spiral-container">
        <h1 className="title">Factorial Spiral</h1>
        <canvas ref={canvasRef} width="600" height="600"></canvas>
      </div>
      <button onClick={handleRecord} className="record-button">
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>
    </div>
  );
};

export default FactorialSpiral;
