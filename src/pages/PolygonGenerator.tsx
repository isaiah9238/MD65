import React, { useEffect, useRef, useState } from 'react';
import './PolygonGenerator.css';

const PolygonGenerator: React.FC = () => {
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

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    let radius = 20;
    let sides = 3;

    ctx.strokeStyle = '#00ff00';
    ctx.lineWidth = 1;
    ctx.shadowBlur = 5;
    ctx.shadowColor = '#00ff00';

    const draw = () => {
      if (sides <= 50) {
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

        sides++;
        animationFrameId.current = requestAnimationFrame(draw);
      } else {
        sides = 3;
        radius = 20;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        animationFrameId.current = requestAnimationFrame(draw);
      }
    };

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
        <h1 className="title">Polygons from 3 to 50 sides</h1>
        <canvas ref={canvasRef} width="800" height="800"></canvas>
      </div>
      <button onClick={handleRecord} className="record-button">
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>
    </div>
  );
};

export default PolygonGenerator;
