import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeDeeCube() {
  // We use a ref to attach the 3D canvas to a standard HTML div
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Grab the width and height of the container div, not the whole window
    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 500; // Default height of 500px

    // 1. Setup the Scene, Camera, and Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // 2. Create the Cube (Geometry + Material = Mesh)
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });
    const cube = new THREE.Mesh(geometry, material);
    
    scene.add(cube);

    // Pull the camera back so we aren't inside the cube
    camera.position.z = 3;

    // 3. The Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Rotate the cube a tiny bit every frame
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      
      renderer.render(scene, camera);
    };
    animate();

    // 4. Cleanup (Crucial for Vite's hot-reloading)
    return () => {
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current) {
         mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  // This div acts as the window for our 3D scene
  return (
    <div 
      ref={mountRef} 
      style={{ width: '100%', height: '500px', backgroundColor: '#000', borderRadius: '8px' }} 
    />
  );
}