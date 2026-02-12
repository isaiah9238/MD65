import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import './ThreeDeeEllipsoid.css';

const ThreeDeeEllipsoid: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement);

    // Ellipsoid Geometry
    const geometry = new THREE.SphereGeometry(8, 32, 32);
    const material = new THREE.MeshStandardMaterial({ color: 0x0077ff, wireframe: true });
    const ellipsoid = new THREE.Mesh(geometry, material);
    ellipsoid.scale.set(1, 1.5, 1); // Scale the sphere to create an ellipsoid
    scene.add(ellipsoid);

    // Lighting
    const pointLight = new THREE.PointLight(0xffffff);
    pointLight.position.set(10, 10, 10);
    const ambientLight = new THREE.AmbientLight(0xffffff);
    scene.add(pointLight, ambientLight);

    camera.position.z = 30;

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      ellipsoid.rotation.x += 0.01;
      ellipsoid.rotation.y += 0.005;
      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        if (mountRef.current) {
            const width = mountRef.current.clientWidth;
            const height = mountRef.current.clientHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div className="three-dee-ellipsoid-container" ref={mountRef} />;
};

export default ThreeDeeEllipsoid;
