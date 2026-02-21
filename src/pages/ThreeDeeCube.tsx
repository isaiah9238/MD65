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

    // 1. Set up the Scene and Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    
    // 2. Initialize the Renderer and TURN ON SHADOWS
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true; // Crucial for shadows!
    renderer.shadowMap.type = THREE.PCFSoftShadowMap; // Makes the shadow edges softer
    mountRef.current.appendChild(renderer.domElement);

    // 3. Build the Room (The Inside-Out Box)
    const roomGeo = new THREE.BoxGeometry(10, 10, 10);
    const roomMat = new THREE.MeshStandardMaterial({ 
      color: 0xeeeeee, 
      side: THREE.BackSide // We render the INSIDE walls
    });
    const room = new THREE.Mesh(roomGeo, roomMat);
    room.receiveShadow = true; // The room catches the shadow
    scene.add(room);

    // 4. Build the Floating Cube
    const cubeGeo = new THREE.BoxGeometry(1, 1, 1);
    const cubeMat = new THREE.MeshStandardMaterial({ 
      color: 0x00aaff, 
      roughness: 0.2, 
      metalness: 0.1 
    });
    const cube = new THREE.Mesh(cubeGeo, cubeMat);
    cube.castShadow = true; // The cube blocks the light
    scene.add(cube);
    
    // Lift the camera up and back so we have a good view of the floor
    camera.position.set(0, 1.5, 4);

    // 5. Add the Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4); 
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2);
    dirLight.position.set(2, 4, 2); // Positioned high and to the right
    dirLight.castShadow = true; // The light generates the shadow rays
    
    // Increase shadow resolution for a crisper look
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    scene.add(dirLight);

    // 6. Add Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; 
    controls.dampingFactor = 0.05;

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Make the cube spin and gently float up and down using a sine wave
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      cube.position.y = Math.sin(Date.now() * 0.002) * 0.5; 
      
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (mountRef.current) mountRef.current.innerHTML = ''; 
      
      controls.dispose();
      roomGeo.dispose();
      roomMat.dispose();
      cubeGeo.dispose();
      cubeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      style={{ width: '100%', height: '500px', backgroundColor: '#000', borderRadius: '8px', cursor: 'grab' }} 
    />
  );
}