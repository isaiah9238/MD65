import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { ParametricGeometry } from 'three/examples/jsm/geometries/ParametricGeometry.js';
import './MobiusStrip.css';

const MobiusStrip: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, mountRef.current.clientWidth / mountRef.current.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    mountRef.current.appendChild(renderer.domElement);

    // Mobius Strip parametric function
    const mobiusFunction = (u: number, v: number, target: THREE.Vector3) => {
      u = u - 0.5;
      const t = 2 * Math.PI * v;
      const x = Math.cos(t) * (1 + 0.5 * u * Math.cos(t / 2));
      const y = Math.sin(t) * (1 + 0.5 * u * Math.cos(t / 2));
      const z = 0.5 * u * Math.sin(t / 2);
      target.set(x, y, z).multiplyScalar(10);
    };

    const geometry = new ParametricGeometry(mobiusFunction, 25, 25);
    const material = new THREE.MeshStandardMaterial({ color: 0x9932CC, wireframe: true, side: THREE.DoubleSide });
    const mobiusStrip = new THREE.Mesh(geometry, material);
    scene.add(mobiusStrip);

    const pointLight = new THREE.PointLight(0xffffff);
    pointLight.position.set(20, 20, 20);
    const ambientLight = new THREE.AmbientLight(0xffffff);
    scene.add(pointLight, ambientLight);

    camera.position.z = 30;

    const animate = () => {
      requestAnimationFrame(animate);
      mobiusStrip.rotation.x += 0.005;
      mobiusStrip.rotation.y += 0.005;
      renderer.render(scene, camera);
    };

    animate();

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

  return <div className="mobius-strip-container" ref={mountRef} />;
};

export default MobiusStrip;
