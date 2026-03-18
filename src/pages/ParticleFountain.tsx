import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
// @ts-expect-error -- no type definitions available
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import './ParticleFountain.css';

const ParticleFountain: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);
    const [particleCount, setParticleCount] = useState(5000);
    const [particleColor, setParticleColor] = useState('#00ffff');
    const [fountainStrength, setFountainStrength] = useState(10);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.z = 50;

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;

        // Particle System
        let particles: THREE.Points;
        let particleGeometry: THREE.BufferGeometry;
        let particleVelocities: THREE.Vector3[] = [];

        const createParticles = () => {
            particleGeometry = new THREE.BufferGeometry();
            const positions = new Float32Array(particleCount * 3);
            particleVelocities = [];

            for (let i = 0; i < particleCount; i++) {
                positions[i * 3] = 0;
                positions[i * 3 + 1] = 0;
                positions[i * 3 + 2] = 0;

                const velocity = new THREE.Vector3(
                    (Math.random() - 0.5) * fountainStrength * 0.2,
                    Math.random() * fountainStrength,
                    (Math.random() - 0.5) * fountainStrength * 0.2
                );
                particleVelocities.push(velocity);
            }

            particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            const particleMaterial = new THREE.PointsMaterial({ color: new THREE.Color(particleColor), size: 0.2 });
            particles = new THREE.Points(particleGeometry, particleMaterial);
            scene.add(particles);
        };

        createParticles();

        const gravity = new THREE.Vector3(0, -0.05, 0);

        const animate = () => {
            requestAnimationFrame(animate);
            const positions = particleGeometry.attributes.position.array as Float32Array;

            for (let i = 0; i < particleCount; i++) {
                particleVelocities[i].add(gravity);
                positions[i * 3] += particleVelocities[i].x;
                positions[i * 3 + 1] += particleVelocities[i].y;
                positions[i * 3 + 2] += particleVelocities[i].z;

                if (positions[i * 3 + 1] < -10) {
                    positions[i * 3] = 0;
                    positions[i * 3 + 1] = 0;
                    positions[i * 3 + 2] = 0;
                    particleVelocities[i].set(
                        (Math.random() - 0.5) * fountainStrength * 0.2,
                        Math.random() * fountainStrength,
                        (Math.random() - 0.5) * fountainStrength * 0.2
                    );
                }
            }

            particleGeometry.attributes.position.needsUpdate = true;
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
            scene.remove(particles);
            particleGeometry.dispose();
        };
    }, [particleCount, particleColor, fountainStrength]);

    return (
        <div className="fountain-container" ref={mountRef}>
            <div className="fountain-controls">
                <h2 className="fountain-title">Particle Fountain</h2>
                <div className="control-group">
                    <label>Particle Count: {particleCount}</label>
                    <input type="range" min="100" max="20000" value={particleCount} onChange={(e) => setParticleCount(parseInt(e.target.value))} />
                </div>
                <div className="control-group">
                    <label>Color</label>
                    <input type="color" value={particleColor} onChange={(e) => setParticleColor(e.target.value)} />
                </div>
                <div className="control-group">
                    <label>Strength: {fountainStrength}</label>
                    <input type="range" min="1" max="30" value={fountainStrength} onChange={(e) => setFountainStrength(parseInt(e.target.value))} />
                </div>
            </div>
        </div>
    );
};

export default ParticleFountain;
