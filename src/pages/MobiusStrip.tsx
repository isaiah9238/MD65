import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
// 1. Updated import path for modern Vite setups
import { ParametricGeometry } from 'three/addons/geometries/ParametricGeometry.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './MobiusStrip.css';

const MobiusStrip: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;
    
    // 2. The Ghost Canvas Fix
    mountRef.current.innerHTML = '';

    const currentMount = mountRef.current;
    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight || 500;

    // --- RESTORED CAMERA & SCENE ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x222222); // The dark grey void

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    canvasRef.current = renderer.domElement;
    currentMount.appendChild(renderer.domElement);

    // Mobius Strip parametric function
    const mobiusFunction = (u: number, v: number, target: THREE.Vector3) => {
      u = u - 0.5;
      const t = 2 * Math.PI * v;
      const x = Math.cos(t) * (1 + 0.5 * u * Math.cos(t / 2));
      const y = Math.sin(t) * (1 + 0.5 * u * Math.cos(t / 2));
      const z = 0.5 * u * Math.sin(t / 2);
      target.set(x, y, z).multiplyScalar(10);
    };

    const geometry = new ParametricGeometry(mobiusFunction, 64, 64); 

    // The Brushed Metal Material
    const material = new THREE.MeshStandardMaterial({ 
        color: 0xeeeeee, 
        metalness: 0.6,  // Absorbs a little light
        roughness: 0.3,  // Scatters the light across the curves
        side: THREE.DoubleSide 
    });
    
    const mobiusStrip = new THREE.Mesh(geometry, material);
    scene.add(mobiusStrip);

    // Studio Lighting (Crucial for making metal look good!)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.5);
    mainLight.position.set(20, 20, 20);
    scene.add(mainLight);

    const cyanRimLight = new THREE.DirectionalLight(0x00ffff, 2);
    cyanRimLight.position.set(-20, -10, -20);
    scene.add(cyanRimLight);

    const magentaRimLight = new THREE.DirectionalLight(0xff00ff, 2);
    magentaRimLight.position.set(20, -10, -20);
    scene.add(magentaRimLight);

    // Keep the camera pulled back!
    camera.position.z = 30;

    // 4. Added OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      mobiusStrip.rotation.x += 0.005;
      mobiusStrip.rotation.y += 0.005;
      
      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const newWidth = currentMount.clientWidth;
      const newHeight = currentMount.clientHeight || 500;
      renderer.setSize(newWidth, newHeight);
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Call once to ensure perfect fit

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount) {
        currentMount.innerHTML = '';
      }
      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  // 5. Ported over your excellent recording function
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
        link.download = `MobiusStrip_${Date.now()}.webm`;
        link.click();
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  return (
    <div>
      <div className="mobius-strip-container" ref={mountRef} style={{ cursor: 'grab' }} />
      <div className="controls" style={{ marginTop: '15px' }}>
        <button onClick={handleRecord} className="record-button">
          {isRecording ? 'Stop Recording' : 'Start Recording'}
        </button>
      </div>
    </div>
  );
};

export default MobiusStrip;