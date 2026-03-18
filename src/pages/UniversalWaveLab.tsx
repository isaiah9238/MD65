import { useState, useRef, useEffect } from 'react';

const UniversalWaveLab = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [isUnison, setIsUnison] = useState(true);
  const [baseFreq, setBaseFreq] = useState(0.05);
  const [isAudioOn, setIsAudioOn] = useState(false);
  const [volume, setVolume] = useState(0.5);

  // Animation and Audio logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let time = 0;

    if (isAudioOn) {
      audioContextRef.current = new (window.AudioContext || (window as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      oscillatorRef.current = audioContextRef.current.createOscillator();
      gainRef.current = audioContextRef.current.createGain();
      oscillatorRef.current.connect(gainRef.current);
      gainRef.current.connect(audioContextRef.current.destination);
      oscillatorRef.current.start();
    } else {
      oscillatorRef.current?.stop();
      audioContextRef.current?.close();
    }

    const render = () => {
      if (!ctx) return;
      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      time += 0.04;

      let ySum = 0;

      for (let i = 0; i < 12; i++) {
        const ratio = isUnison ? 1.0 : 1.0 + (i * 0.005);
        ctx.beginPath();
        ctx.lineWidth = 1.5;

        for (let x = 0; x < canvas.width; x++) {
          const y = (canvas.height / 2) + Math.sin(x * baseFreq * ratio + time) * 80;
          ySum += y;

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

      if (isAudioOn && oscillatorRef.current && gainRef.current) {
        const avgY = ySum / (12 * canvas.width);
        const frequency = 200 + (avgY / canvas.height) * 600; // Map y to a frequency range
        oscillatorRef.current.frequency.setValueAtTime(frequency, audioContextRef.current!.currentTime);
        gainRef.current.gain.setValueAtTime(volume, audioContextRef.current!.currentTime);
      }

      requestAnimationFrame(render);
    };
    render();

    return () => {
      oscillatorRef.current?.stop();
      audioContextRef.current?.close();
    };
  }, [baseFreq, isUnison, isAudioOn, volume]);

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
        link.download = `UniversalWaveLab_${Date.now()}.webm`;
        link.click();
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  return (
    <div style={{ backgroundColor: '#121212', padding: '40px', textAlign: 'center', minHeight: '100vh' }}>
      <div style={{ border: '3px solid #00ff00', boxShadow: '0 0 15px #00ff00', display: 'inline-block', borderRadius: '8px' }}>
        <canvas ref={canvasRef} width={800} height={400} style={{ display: 'block' }} />
      </div>

      <div style={{ marginTop: '20px' }}>
        <input
          type="range" min="0.01" max="0.1" step="0.001"
          value={baseFreq} onChange={(e) => setBaseFreq(parseFloat(e.target.value))}
          style={{ width: '300px', accentColor: '#00ff00' }}
        />
        
        <div style={{ marginTop: '10px' }}>
          <input
            type="range" min="0" max="1" step="0.01"
            value={volume} onChange={(e) => setVolume(parseFloat(e.target.value))}
            style={{ width: '300px', accentColor: '#00ff00' }}
          />
        </div>

        <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
          <button onClick={() => setIsUnison(!isUnison)} style={buttonStyle('#00ff00')}>
            {isUnison ? "SPREAD FREQUENCIES" : "UNISON (SINGLE SHAPE)"}
          </button>
          <button onClick={() => setIsAudioOn(!isAudioOn)} style={buttonStyle(isAudioOn ? '#ff4444' : '#00ff00')}>
            {isAudioOn ? "DISABLE AUDIO" : "ENABLE AUDIO"}
          </button>
          <button onClick={handleRecord} style={buttonStyle(isRecording ? '#ff4444' : '#ff0000')}>
            {isRecording ? "STOP RECORDING" : "LOCAL RECORD"}
          </button>
        </div>
      </div>
    </div>
  );
};

const buttonStyle = (color: string) => ({
  background: 'transparent',
  border: `2px solid ${color}`,
  color: color,
  padding: '10px 20px',
  cursor: 'pointer',
  fontWeight: 'bold',
  borderRadius: '8px'
});

export default UniversalWaveLab;
