import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { ParametricGeometry } from 'three/examples/jsm/geometries/ParametricGeometry.js';
import './MobiusStrip.css';

const MobiusStrip: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    canvasRef.current = renderer.domElement;
    currentMount.appendChild(renderer.domElement);

    // Mobius Strip Geometry
    const mobiusFunction = (u: number, t: number, target: THREE.Vector3) => {
        u *= 2 * Math.PI;
        t = t * 2 - 1;
        const x = Math.cos(u) * (1 + t * Math.cos(u / 2));
        const y = Math.sin(u) * (1 + t * Math.cos(u / 2));
        const z = t * Math.sin(u / 2);
        target.set(x, y, z).multiplyScalar(15);
    };

    const geometry = new ParametricGeometry(mobiusFunction, 25, 25);
    const material = new THREE.MeshStandardMaterial({ color: 0xda70d6, wireframe: true, side: THREE.DoubleSide });
    const mobiusStrip = new THREE.Mesh(geometry, material);
    scene.add(mobiusStrip);

    // Lighting
    const pointLight = new THREE.PointLight(0xffffff);
    pointLight.position.set(25, 25, 25);
    const ambientLight = new THREE.AmbientLight(0xffffff);
    scene.add(pointLight, ambientLight);

    camera.position.z = 50;

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      mobiusStrip.rotation.x += 0.005;
      mobiusStrip.rotation.y += 0.005;
      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        const width = currentMount.clientWidth;
        const height = currentMount.clientHeight;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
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
        link.download = `MobiusStrip_${Date.now()}.webm`;
        link.click();
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  return (
    <div>
      <div className="mobius-strip-container" ref={mountRef} />
      <button onClick={handleRecord} className="record-button">
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>
    </div>
  );
};

export default MobiusStrip;
