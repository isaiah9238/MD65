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

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer();
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        const geometry = new THREE.CylinderGeometry(outerRadius, outerRadius, length, 32, 1, true);
        const innerGeometry = new THREE.CylinderGeometry(innerRadius, innerRadius, length, 32, 1, true);
        
        const material = new THREE.MeshBasicMaterial({ color: 0x00ff00, wireframe: true });

        const outerCylinder = new THREE.Mesh(geometry, material);
        const innerCylinder = new THREE.Mesh(innerGeometry, material);

        const tube = new THREE.Group();
        tube.add(outerCylinder);
        tube.add(innerCylinder);

        scene.add(tube);

        camera.position.z = 10;

        let animationFrameId: number;
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            tube.rotation.x += 0.01;
            tube.rotation.y += 0.01;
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
            geometry.dispose();
            innerGeometry.dispose();
            material.dispose();
            renderer.dispose();
        };
    }, [innerRadius, outerRadius, length]);

    return (
        <div className="three-dee-cylinder-container">
            <div className="controls">
                <label>
                    Inner Radius: {innerRadius}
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
                    Outer Radius: {outerRadius}
                    <input 
                        type="range" 
                        min="0.2" 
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
            <div ref={mountRef} className="three-dee-cylinder-mount"></div>
        </div>
    );
};

export default ThreeDeeCylinder;
