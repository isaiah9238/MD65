import React, { useState, useEffect, useRef } from 'react';

const UniversalWaveLab = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [baseFreq, setBaseFreq] = useState(0.05);
  const [isLocked, setIsLocked] = useState(true);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let time = 0;

    const render = () => {
      if (!ctx) return;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      time += 0.04;

      // The 12 "Voices" of the environment
      for (let i = 0; i < 12; i++) {
        const ratio = isLocked ? 1 : 1 + (i * 0.004);
        ctx.beginPath();
        
        for (let x = 0; x < canvas.width; x++) {
          const y = (canvas.height / 2) + Math.sin(x * baseFreq * ratio + time) * 100;
          
          // High Pitch White / Low Pitch Black gradient mapping
          const brightness = Math.max(0, Math.min(255, 255 - ((y / canvas.height) * 255)));
          ctx.strokeStyle = `rgb(${brightness}, ${brightness}, ${brightness})`;

          if (x === 0) ctx.moveTo(x, y);
          else {
            ctx.lineTo(x, y);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x, y);
          }
        }
      }
      requestAnimationFrame(render);
    };
    render();
  }, [baseFreq, isLocked]);

  const downloadRecording = () => {
    // Logic to capture and download a local .webm file for the user
    // This allows them to save their "shape" without needing a login
  };

  return (
    <div style={{ backgroundColor: '#050505', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px' }}>
      <div style={{ border: '2px solid #00ff00', boxShadow: '0 0 20px #00ff0033', borderRadius: '4px', overflow: 'hidden' }}>
        <canvas ref={canvasRef} width={1200} height={600} style={{ width: '100%', maxWidth: '900px', display: 'block' }} />
      </div>

      <div style={{ marginTop: '30px', color: '#fff', textAlign: 'center', width: '100%', maxWidth: '600px' }}>
        <input 
          type="range" min="0.01" max="0.1" step="0.001" 
          value={baseFreq} onChange={(e) => setBaseFreq(parseFloat(e.target.value))}
          style={{ width: '100%', cursor: 'pointer', accentColor: '#00ff00' }}
        />
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '20px' }}>
          <button onClick={() => setIsLocked(!isLocked)} style={buttonStyle}>
            {isLocked ? "Unison (Single Shape)" : "Spread Frequencies"}
          </button>
          <button onClick={downloadRecording} style={{ ...buttonStyle, borderColor: '#ff0000', color: '#ff0000' }}>
            Local Record
          </button>
        </div>
      </div>
    </div>
  );
};

const buttonStyle = {
  background: 'transparent',
  border: '1px solid #00ff00',
  color: '#00ff00',
  padding: '10px 20px',
  cursor: 'pointer',
  textTransform: 'uppercase' as const,
  letterSpacing: '1px'
};

export default UniversalWaveLab;