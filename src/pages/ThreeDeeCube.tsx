import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export default function ThreeDeeCube() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    mountRef.current.innerHTML = '';

    const width = mountRef.current.clientWidth;
    const height = mountRef.current.clientHeight || 500; 

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    
    renderer.setSize(width, height);
    mountRef.current.appendChild(renderer.domElement);

    // 1. Swap the material to one that reacts to light
    const geometry = new THREE.BoxGeometry(1, 1, 1);
    const material = new THREE.MeshStandardMaterial({ 
      color: 0x00aaff, // A nice solid blue
      roughness: 0.2,  // Lower roughness makes it look shiny and smooth
      metalness: 0.1   // Adds a tiny bit of physical weight to the look
    });
    const cube = new THREE.Mesh(geometry, material);
    
    scene.add(cube);
    camera.position.z = 3;

    // 2. Add an Ambient Light (Base illumination)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4); 
    scene.add(ambientLight);

    // 3. Add a Directional Light (The "Sun")
    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    // Position the light up, to the right, and slightly in front of the cube
    directionalLight.position.set(5, 5, 2); 
    scene.add(directionalLight);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; 
    controls.dampingFactor = 0.05;

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current) {
         mountRef.current.innerHTML = ''; 
      }
      
      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{ width: '100%', height: '500px', backgroundColor: '#111', borderRadius: '8px', cursor: 'grab' }} 
    />
  );
}