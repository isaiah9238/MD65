import React, { useEffect, useRef, useState } from 'react';
import './PolygonGenerator.css';

const PolygonGenerator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameId = useRef<number | null>(null);
  
  // --- STATE CONTROLS ---
  const [sides, setSides] = useState(20);
  const [twist, setTwist] = useState(0.05);
  const [density, setDensity] = useState(1);
  const [showSymmetry, setShowSymmetry] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  // New variables for better control
  const [baseVisible, setBaseVisible] = useState(true);
  const [starVisible, setStarVisible] = useState(true);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [isProcessing, setIsProcessing] = useState(false);

  // --- BUTTON LOGIC ---

  // 1. Snapshot Tool
  const saveImage = () => {
    const canvas = canvasRef.current;
    if (!canvas || isProcessing) return;

    setIsProcessing(true);
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `Vortex_Photo_${Date.now()}.png`;
        link.click();
        URL.revokeObjectURL(url);
      }
      setIsProcessing(false);
    }, 'image/png');
  };

  // 2. Video Recorder Tool (Fixed "NewMediaRecorder" typo)
  const handleRecord = () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      const stream = canvasRef.current?.captureStream(30);
      
      // Fix: Use "MediaRecorder", not "NewMediaRecorder"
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
        link.download = `Vortex_Video_${Date.now()}.webm`;
        link.click();
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  // 3. Reset Tool
  const resetSliders = () => {
    setSides(20);
    setTwist(0.05);
    setDensity(1);
    setBaseVisible(true);
    setStarVisible(true);
    setShowSymmetry(false);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    let globalRotation = 0; 

    const draw = () => {
      // 1. Fill the background so it's not transparent in saved files
      ctx.fillStyle = "#020617"; // Your Midnight Blue color
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      globalRotation += (Math.PI / 180) * 1.2; 
      const pulse = (Math.sin(Date.now() / 800) + 1) / 2; 

      for (let r = 0; r <= 80; r += 8) { 
        const currentRadius = 20 + r * 4.75; 
        if (currentRadius > 400) break;

        const lightness = 25 + (75 - 25) * (1 - currentRadius / 400);
        const sizeFactor = Math.max(0.1, 1 - (currentRadius / 420));
        const gridWeight = (1.2 + (pulse * 1)) * sizeFactor;

        const drawShape = (rotOffset: number, hue: number, d: number, opacity: number) => {
          ctx.strokeStyle = `hsla(${hue}, 100%, ${lightness}%, ${opacity})`;
          ctx.shadowColor = `hsla(${hue}, 100%, ${lightness}%, ${opacity})`;
          ctx.lineWidth = gridWeight;
          ctx.shadowBlur = 10 * sizeFactor;
          ctx.beginPath();
          for (let i = 0; i <= sides; i++) {
            const angle = ((i * d / sides) * Math.PI * 2) + rotOffset + (r * twist);
            const x = centerX + Math.cos(angle) * currentRadius;
            const y = centerY + Math.sin(angle) * currentRadius;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        };

        // 1. Yellow Base (Density 1)
        if (baseVisible) drawShape(globalRotation, 60, 1, 0.8);

        // 2. Green Star Overlay (User Density)
        if (starVisible) drawShape(globalRotation, 120, density, 0.6);

        // 3. Dual Mode (Cyan Mirror)
        if (showSymmetry) drawShape(-globalRotation, 180, 1, 0.4);
      }
      animationFrameId.current = requestAnimationFrame(draw);
    };

    draw();
    return () => { if (animationFrameId.current) cancelAnimationFrame(animationFrameId.current); };
  }, [sides, twist, density, showSymmetry, baseVisible, starVisible]);

  return (
    <div className="polygon-generator-container">
      <h1 className="title">Vortex Engine</h1>
      <canvas ref={canvasRef} width="800" height="800"></canvas>

      <div className="controls">
        <div className="control-group">
          <label>Sides: {sides}</label>
          <input type="range" min="3" max="20" value={sides} onChange={(e) => setSides(Number(e.target.value))} className="slider" />
        </div>
        <div className="control-group">
          <label>Twist: {twist.toFixed(2)}</label>
          <input type="range" min="0" max="0.2" step="0.01" value={twist} onChange={(e) => setTwist(Number(e.target.value))} className="slider" />
        </div>
        <div className="control-group">
          <label>Star Density: {density}</label>
          <input type="range" min="1" max="10" value={density} onChange={(e) => setDensity(Number(e.target.value))} className="slider" />
        </div>
        
        <div className="toggle-row">
          <label><input type="checkbox" checked={baseVisible} onChange={(e) => setBaseVisible(e.target.checked)} /> Base</label>
          <label><input type="checkbox" checked={starVisible} onChange={(e) => setStarVisible(e.target.checked)} /> Star</label>
          <label><input type="checkbox" checked={showSymmetry} onChange={(e) => setShowSymmetry(e.target.checked)} /> Dual</label>
        </div>

        <div className="button-group">
        <button 
          onClick={handleRecord} 
          disabled={isProcessing}
          className={`action-button ${isRecording ? 'recording' : ''}`}
        >
          {isRecording ? '🛑 Stop' : '⏺ Record'}
        </button>

        <button 
          onClick={saveImage} 
          disabled={isProcessing || isRecording}
          className="action-button"
        >
          {isProcessing ? '⏳ Busy...' : '📸 Snap'}
        </button>

        <button 
          onClick={resetSliders} 
          disabled={isProcessing || isRecording}
          className="action-button"
        >
          🔄 Reset
        </button>
        </div>
      </div>
    </div>
  );
};

export default PolygonGenerator;