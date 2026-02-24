import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import './WarpSpeed.css';

interface StarVelocity {
    x: number;
    y: number;
    z: number;
}

const WarpSpeed: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);
    const [isWarp, setIsWarp] = useState(false);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.z = 300;

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        // Starfield
        const starCount = 5000;
        const starGeometry = new THREE.BufferGeometry();
        const starPositions = new Float32Array(starCount * 3);
        const starVelocities: StarVelocity[] = [];

        for (let i = 0; i < starCount; i++) {
            const i3 = i * 3;
            starPositions[i3] = (Math.random() - 0.5) * 600;
            starPositions[i3 + 1] = (Math.random() - 0.5) * 600;
            starPositions[i3 + 2] = (Math.random() - 0.5) * 600;
            starVelocities.push({ x: 0, y: 0, z: Math.random() * (isWarp ? 10 : 0.2) + 0.1 });
        }

        starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
        const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 0.7 });
        const stars = new THREE.Points(starGeometry, starMaterial);
        scene.add(stars);

        const animate = () => {
            requestAnimationFrame(animate);
            const positions = starGeometry.attributes.position.array as Float32Array;

            for (let i = 0; i < starCount; i++) {
                const i3 = i * 3;
                const velocity = starVelocities[i];
                if(isWarp) {
                  velocity.z *= 1.05;
                  positions[i3 + 2] += velocity.z;
                } else {
                  velocity.z = 0.2;
                  positions[i3 + 2] += velocity.z;
                }


                if (positions[i3 + 2] > 300) {
                    positions[i3] = (Math.random() - 0.5) * 600;
                    positions[i3 + 1] = (Math.random() - 0.5) * 600;
                    positions[i3 + 2] = -300;
                    if (isWarp) velocity.z = Math.random() * 10 + 0.1;
                }
            }

            starGeometry.attributes.position.needsUpdate = true;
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
            scene.remove(stars);
            starGeometry.dispose();
        };
    }, [isWarp]);

    return (
        <div className="warp-container" ref={mountRef}>
            <div className="warp-controls">
                <span className="switch-label">Warp Drive</span>
                <label className="switch">
                    <input type="checkbox" checked={isWarp} onChange={() => setIsWarp(!isWarp)} />
                    <span className="slider"></span>
                </label>
            </div>
        </div>
    );
};

export default WarpSpeed;
