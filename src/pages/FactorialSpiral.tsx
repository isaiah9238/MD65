import React, { useRef, useEffect, useState } from 'react';
import './FactorialSpiral.css';

// Your original recursive factorial math stays intact!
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
    
    let time = 0;

    const draw = () => {
      // 1. Motion Trail Background
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)';
      ctx.fillRect(0, 0, width, height);

      time += 0.01;

      ctx.beginPath();
      ctx.moveTo(centerX, centerY);

      let currentAngle = 0;
      const maxSteps = 60; // We can now comfortably render 60 factorials!
      const scale = 2.5;   // Visual multiplier for the log curve

      for (let i = 1; i <= maxSteps; i++) {
        const fact = factorial(i);
        
        // 2. The Mathematical Fix: Logarithmic Scaling
        // This compresses massive numbers into smooth pixel distances
        const radius = Math.log(fact) * scale;

        // 3. The Breathing Angle
        // We use your 88.88 degree base, but gently rock it back and forth using time
        const angleIncrement = (Math.PI / 180) * (88.88 + Math.sin(time) * 0.5);
        currentAngle += angleIncrement;

        const x = centerX + Math.cos(currentAngle) * radius;
        const y = centerY + Math.sin(currentAngle) * radius;

        ctx.lineTo(x, y);

        // Draw a tiny white node at each factorial point
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x - 1, y - 1, 2, 2);
      }

      ctx.strokeStyle = '#00ff00';
      ctx.lineWidth = 1.5;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00ff00';
      ctx.stroke();
      ctx.shadowBlur = 0; // Reset shadow for performance

      animationFrameId.current = requestAnimationFrame(draw);
    };

    // Kick off the continuous animation loop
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
      <div className="factorial-spiral-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#000', padding: '20px' }}>
        <h1 className="title" style={{ color: '#0f0', textShadow: '0 0 10px #0f0' }}>Factorial Spiral</h1>
        <canvas 
          ref={canvasRef} 
          width="600" 
          height="600" 
          style={{ border: '2px solid #0f0', borderRadius: '8px', boxShadow: '0 0 20px rgba(0,255,0,0.3)' }}
        />
        <button 
          onClick={handleRecord} 
          className="record-button"
          style={{ 
            marginTop: '20px', 
            padding: '10px 20px', 
            backgroundColor: isRecording ? '#ff0000' : '#00ff00', 
            color: isRecording ? '#fff' : '#000',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {isRecording ? 'Stop Recording' : 'Start Recording'}
        </button>
      </div>
    </div>
  );
};

export default FactorialSpiral;