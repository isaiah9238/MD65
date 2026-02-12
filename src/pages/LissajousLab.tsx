import { useEffect, useRef, useState, useMemo } from 'react';

const LissajousLab = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [baseFreq, setBaseFreq] = useState(0.05);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [activeWaves, setActiveWaves] = useState<string[]>(['Fundamental', 'Harmony (5th)', 'Octave', 'Dissonance']);

  const toggleWave = (id: string) => {
    setActiveWaves(prev => 
      prev.includes(id) ? prev.filter(w => w !== id) : [...prev, id]
    );
  };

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
    if (!ctx) return; // Immediate exit if context fails

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      if (!ctx) return;

      // 1. Background & Motion Trail
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.15)'; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // 2. NEW: Measurement Grid (Bottom Layer)
      ctx.strokeStyle = 'rgba(0, 255, 0, 0.15)'; // Subtle Neon Green
      ctx.lineWidth = 1;
      const gridSize = 50;
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Stronger Center Axis Lines
      ctx.strokeStyle = 'rgba(0, 255, 0, 0.4)';
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0); ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.moveTo(0, canvas.height / 2); ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      time += 1;

      // 3. The Resultant (WHITE) Wave with Glow
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#ffffff';
      
      ctx.beginPath();
      for (let i = 0; i < canvas.width; i++) {
       // Inside the for-loop for the White Wave
      let totalY = 0;
        waves.forEach(wave => {
        if (activeWaves.includes(wave.id)) { // ONLY add if not muted!
          totalY += Math.sin(i * baseFreq * wave.freqRatio + time * 0.05) * 40;
        }
      });
        const y = (canvas.height / 2) + totalY;
        if (i === 0) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // 4. Individual Component Waves (Top Layer)
      waves.forEach((wave) => {
        if (!activeWaves.includes(wave.id)) return;
        ctx.beginPath();
        ctx.strokeStyle = wave.color;
        ctx.globalAlpha = wave.opacity;
        ctx.lineWidth = 2;
        for (let i = 0; i < canvas.width; i++) {
          const y = (canvas.height / 2) + 
                    Math.sin(i * baseFreq * wave.freqRatio + time * 0.05) * 40;
          if (i === 0) ctx.moveTo(i, y);
          else ctx.lineTo(i, y);
        }
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [baseFreq, waves, activeWaves]);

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
        link.download = `LissajousLab_${Date.now()}.webm`;
        link.click();
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black p-8 font-sans">
      <h1 className="text-4xl font-bold text-green-400 mb-6 tracking-widest uppercase" style={{ textShadow: '0 0 10px #0f0' }}>
        Lissajous Lab
      </h1>
      
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={400} 
        className="border-2 border-green-500 rounded-lg shadow-[0_0_20px_rgba(0,255,0,0.5)]"
      />

      {/* Control Container with Gap */}
      <div className="flex flex-col items-center gap-8 mt-10 w-full max-w-md">
        
      {/* Speed/Freq Slider */}
      <div className="flex flex-wrap gap-4 mb-6">
        {waves.map(wave => (
        <button
        key={wave.id}
        onClick={() => toggleWave(wave.id)}
        style={{ 
          borderColor: activeWaves.includes(wave.id) ? wave.color : '#333', // Dark border when off
          boxShadow: activeWaves.includes(wave.id) ? `0 0 10px ${wave.color}` : 'none',
          opacity: activeWaves.includes(wave.id) ? 1 : 0.15, // Dropped to 0.15 for better contrast
          backgroundColor: activeWaves.includes(wave.id) ? 'transparent' : 'black'
        }}
        className="px-3 py-1 border-2 rounded text-xs font-bold uppercase transition-all"
      >
        {wave.id}
      </button>
      ))}
    </div>
    
    {/* Resonance Control Slider - This "Reads" the baseFreq state */}
    <div className="flex flex-col items-center w-full gap-3">
      <label className="text-green-400 text-lg font-bold tracking-wider">
        Resonance: {baseFreq.toFixed(3)}
      </label>
      <input 
        type="range" 
        min="0.01" 
        max="0.2" 
        step="0.001" 
        value={baseFreq} 
        onChange={(e) => setBaseFreq(parseFloat(e.target.value))}
        className="w-full h-2 bg-green-900 rounded-lg appearance-none cursor-pointer accent-green-400 shadow-[0_0_10px_#0f0]"
      />
      </div>

        {/* Record Button */}
        <button 
          onClick={handleRecord} 
          className={`px-8 py-3 rounded-md font-bold text-lg uppercase transition-all duration-300 ${
            isRecording 
            ? 'bg-red-600 text-white animate-pulse' 
            : 'bg-green-500 text-black hover:bg-white hover:shadow-[0_0_20px_#fff]'
          }`}
        >
          {isRecording ? 'Stop Recording' : 'Start Recording'}
        </button>
      </div>
    </div>
  );
}
export default LissajousLab;
