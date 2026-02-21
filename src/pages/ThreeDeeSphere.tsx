import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './ThreeDeeSphere.css';

const ThreeDeeSphere: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;
    
    // BULLETPROOFING: Prevent the ghost canvas bug
    mountRef.current.innerHTML = '';

    const currentMount = mountRef.current;
    const width = currentMount.clientWidth;
    const height = currentMount.clientHeight || 500;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    
    renderer.setSize(width, height);
    canvasRef.current = renderer.domElement;
    currentMount.appendChild(renderer.domElement);

    // --- TEXTURE LOADING ---
    const textureLoader = new THREE.TextureLoader();
    
    // 1. Load the color (The paint)
    const colorTexture = textureLoader.load('https://threejs.org/examples/textures/brick_diffuse.jpg');
    
    // 2. Load the bump data (The physical grooves)
    const bumpTexture = textureLoader.load('https://threejs.org/examples/textures/brick_bump.jpg');

    // Sphere Geometry (Increased segments from 32 to 64 for a perfectly smooth round edge)
    const geometry = new THREE.SphereGeometry(10, 64, 64);
    
    // 3. Update the material to use both textures
    const material = new THREE.MeshStandardMaterial({ 
      map: colorTexture,       // Wraps the color
      bumpMap: bumpTexture,    // Wraps the physical depth data
      bumpScale: 0.2,          // Controls how "deep" the cracks look
      roughness: 0.8,     
      metalness: 0.1
    });
    
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    // Lighting (Upgraded to show off the texture details)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(20, 20, 20);
    scene.add(dirLight);

    camera.position.z = 25;

    // Add OrbitControls so you can drag and inspect the textured sphere
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Auto-rotation (slowed down slightly so you can see the texture)
      sphere.rotation.x += 0.002;
      sphere.rotation.y += 0.005;
      
      controls.update(); // Required for damping
      renderer.render(scene, camera);
    };
    animate();

    // Handle Resize
    const handleResize = () => {
      const newWidth = currentMount.clientWidth;
      const newHeight = currentMount.clientHeight || 500;
      renderer.setSize(newWidth, newHeight);
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call to fit perfectly

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (currentMount) {
        currentMount.innerHTML = ''; // Wipe clean on unmount
      }
      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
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
        link.download = `ThreeDeeSphere_${Date.now()}.webm`;
        link.click();
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  return (
    <div>
      <div className="three-dee-sphere-container" ref={mountRef} style={{ cursor: 'grab' }} />
      <button onClick={handleRecord} className="record-button" style={{ marginTop: '10px' }}>
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>
    </div>
  );
};

export default ThreeDeeSphere;