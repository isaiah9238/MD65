import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import './ThreeDeeCylinder.css';

const ThreeDeeCylinder: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);
    const [innerRadius, setInnerRadius] = useState(1);
    const [outerRadius, setOuterRadius] = useState(2);
    const [length, setLength] = useState(5);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;
        mount.innerHTML = ''; // Clear previous renderer

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        // Material
        const material = new THREE.MeshStandardMaterial({ 
            color: 0x4F738E, 
            wireframe: false, 
            side: THREE.DoubleSide 
        });

        // Geometries
        const cylinderGeo = new THREE.CylinderGeometry(outerRadius, outerRadius, length, 32, 1, true);
        const innerCylinderGeo = new THREE.CylinderGeometry(innerRadius, innerRadius, length, 32, 1, true);
        const topRingGeo = new THREE.RingGeometry(innerRadius, outerRadius, 32);
        const bottomRingGeo = new THREE.RingGeometry(innerRadius, outerRadius, 32);

        // Meshes
        const outerCylinder = new THREE.Mesh(cylinderGeo, material);
        const innerCylinder = new THREE.Mesh(innerCylinderGeo, material);
        const topRing = new THREE.Mesh(topRingGeo, material);
        const bottomRing = new THREE.Mesh(bottomRingGeo, material);

        // Position the rings
        topRing.position.y = length / 2;
        topRing.rotation.x = Math.PI / 2; 

        bottomRing.position.y = -length / 2;
        bottomRing.rotation.x = Math.PI / 2;

        const tube = new THREE.Group();
        tube.add(outerCylinder);
        tube.add(innerCylinder);
        tube.add(topRing);
        tube.add(bottomRing);

        scene.add(tube);
        
        // Lights
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 10, 7.5);
        scene.add(directionalLight);

        camera.position.z = 12;

        let animationFrameId: number;
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            tube.rotation.x += 0.005;
            tube.rotation.y += 0.005;
            renderer.render(scene, camera);
        };

        animate();

        const handleResize = () => {
            if(mount) {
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
            cylinderGeo.dispose();
            innerCylinderGeo.dispose();
            topRingGeo.dispose();
            bottomRingGeo.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, [innerRadius, outerRadius, length]);

    return (
        <div className="three-dee-cylinder-container">
             <div ref={mountRef} className="three-dee-cylinder-mount"></div>
            <div className="controls">
                <label>
                    Inner Radius: {innerRadius.toFixed(1)}
                    <input 
                        type="range" 
                        min="0.1" 
                        max="5" 
                        step="0.1" 
                        value={innerRadius} 
                        onChange={(e) => setInnerRadius(parseFloat(e.target.value))} 
                    />
                </label>
                <label>
                    Outer Radius: {outerRadius.toFixed(1)}
                    <input 
                        type="range" 
                        min={innerRadius + 0.1} 
                        max="10" 
                        step="0.1" 
                        value={outerRadius} 
                        onChange={(e) => setOuterRadius(parseFloat(e.target.value))} 
                    />
                </label>
                <label>
                    Length: {length}
                    <input 
                        type="range" 
                        min="1" 
                        max="20" 
                        step="1" 
                        value={length} 
                        onChange={(e) => setLength(parseFloat(e.target.value))} 
                    />
                </label>
            </div>
        </div>
    );
};

export default ThreeDeeCylinder;
