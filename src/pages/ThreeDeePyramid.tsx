import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import './ThreeDeePyramid.css';

const ThreeDeePyramid: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);
    const [sides, setSides] = useState(4);
    const [baseArea, setBaseArea] = useState(5);
    const [height, setHeight] = useState(5);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;
        mount.innerHTML = '';

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x1a1a1a);

        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.z = 15;

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;

        // Pyramid Material
        const pyramidMaterial = new THREE.MeshStandardMaterial({
            color: 0xD2B48C, // Sand color
            roughness: 0.8,
            metalness: 0.2,
        });

        // Pyramid Geometry
        const pyramidGeometry = new THREE.ConeGeometry(baseArea, height, sides);
        const pyramid = new THREE.Mesh(pyramidGeometry, pyramidMaterial);
        scene.add(pyramid);

        // Edges
        const edges = new THREE.EdgesGeometry(pyramidGeometry);
        const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x5C4033, linewidth: 2 }); // Dark brown edges
        const wireframe = new THREE.LineSegments(edges, edgeMaterial);
        pyramid.add(wireframe);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 15, 10);
        scene.add(directionalLight);

        let animationFrameId: number;
        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            controls.update();
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            if (mount) {
                camera.aspect = mount.clientWidth / mount.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(mount.clientWidth, mount.clientHeight);
            }
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            if (mount.contains(renderer.domElement)) {
              mount.removeChild(renderer.domElement);
            }
            cancelAnimationFrame(animationFrameId);
            pyramidGeometry.dispose();
            pyramidMaterial.dispose();
            edges.dispose();
            edgeMaterial.dispose();
        };

    }, [sides, baseArea, height]);

    return (
        <div className="pyramid-container">
            <div ref={mountRef} className="pyramid-mount" />
            <div className="pyramid-controls">
                <div className="slider-group">
                    <label>Sides: {sides}</label>
                    <input
                        type="range"
                        min="3"
                        max="20"
                        step="1"
                        value={sides}
                        onChange={(e) => setSides(parseInt(e.target.value))}
                        className="slider"
                    />
                </div>
                <div className="slider-group">
                    <label>Base Size: {baseArea.toFixed(1)}</label>
                    <input
                        type="range"
                        min="1"
                        max="10"
                        step="0.1"
                        value={baseArea}
                        onChange={(e) => setBaseArea(parseFloat(e.target.value))}
                        className="slider"
                    />
                </div>
                <div className="slider-group">
                    <label>Height: {height.toFixed(1)}</label>
                    <input
                        type="range"
                        min="1"
                        max="10"
                        step="0.1"
                        value={height}
                        onChange={(e) => setHeight(parseFloat(e.target.value))}
                        className="slider"
                    />
                </div>
            </div>
        </div>
    );
};

export default ThreeDeePyramid;
