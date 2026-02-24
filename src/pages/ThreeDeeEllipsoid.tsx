import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import './ThreeDeeEllipsoid.css';

const ThreeDeeEllipsoid: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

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

    let animationFrameId: number;
    // Animation Loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      ellipsoid.rotation.x += 0.01;
      ellipsoid.rotation.y += 0.005;
      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        if (mount) {
            const width = mount.clientWidth;
            const height = mount.clientHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (mount) {
        mount.removeChild(renderer.domElement);
      }
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return <div className="three-dee-ellipsoid-container" ref={mountRef} />;
};

export default ThreeDeeEllipsoid;
