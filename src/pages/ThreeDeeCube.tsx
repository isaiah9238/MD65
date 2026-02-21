import { useEffect, useRef } from 'react';
import * as THREE from 'three';
// 1. Import OrbitControls directly from the Three.js addons folder
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default function ThreeDeeCube() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Clear out any ghost canvases
    mountRef.current.innerHTML = '';

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 500; 

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    const cube = new THREE.Mesh(geometry, material);
    
    scene.add(cube);
    camera.position.z = 3;

    // 2. Initialize OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // Adds a smooth, gliding friction effect
    controls.dampingFactor = 0.05;

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // We can keep the slow auto-rotation alongside your mouse controls!
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      
      // 3. Update the controls every frame (required for damping to work)
      controls.update();
      
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current) {
         mountRef.current.innerHTML = ''; 
      }
      
      // 4. Always dispose of controls to prevent memory leaks
      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      // Added cursor: 'grab' so the mouse looks like a hand when hovering!
      style={{ width: '100%', height: '500px', backgroundColor: '#000', borderRadius: '8px', cursor: 'grab' }} 
    />
  );
}