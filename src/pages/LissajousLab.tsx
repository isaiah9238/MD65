import React, { useEffect, useRef, useState, useMemo } from 'react';

const LissajousLab = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [baseFreq, setBaseFreq] = useState(0.05);

  // Define the "Taught" Frequencies
  const waves = useMemo(() => [
    { id: 'Fundamental', freqRatio: 1, color: '#00ff00', opacity: 0.8 },
    { id: 'Harmony (5th)', freqRatio: 1.5, color: '#0088ff', opacity: 0.6 },
    { id: 'Octave', freqRatio: 2, color: '#ff00ff', opacity: 0.4 },
    { id: 'Dissonance', freqRatio: 1.1, color: '#ff8800', opacity: 0.3 }
  ], []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId: number;
    let time = 0;

    const render = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 1;

      // Draw Lissajous Interaction (Wave 1 vs Wave 2)
      ctx.beginPath();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      
      for (let i = 0; i < canvas.width; i++) {
        const x = i;
        // Frequency logic: f * ratio
        const y = (canvas.height / 2) + 
                  Math.sin(i * baseFreq * waves[0].freqRatio + time * 0.05) * 50 +
                  Math.sin(i * baseFreq * waves[1].freqRatio + time * 0.05) * 50;
        
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Draw Individual Component Waves
      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.globalAlpha = wave.opacity;
        for (let i = 0; i < canvas.width; i++) {
          const y = (canvas.height / 2) + 
                    Math.sin(i * baseFreq * wave.freqRatio + time * 0.05) * 30;
          if (i === 0) ctx.moveTo(i, y);
          else ctx.lineTo(i, y);
        }
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [baseFreq, waves]);

  return (
    <div className="flex flex-col items-center bg-black p-4 rounded-lg">
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={400} 
        className="border border-green-900 rounded"
      />
      <div className="mt-4 text-white">
        <label className="mr-2">Base Frequency Adjustment:</label>
        <input 
          type="range" 
          min="0.01" 
          max="0.2" 
          step="0.01" 
          value={baseFreq} 
          onChange={(e) => setBaseFreq(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
};

export default LissajousLab;