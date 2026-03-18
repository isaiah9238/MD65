import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
// @ts-expect-error -- no type definitions available
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import './SolarSystem.css';

const SolarSystem: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // Scene and Camera
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 2000);
        camera.position.set(0, 50, 200);

        // Renderer
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        // Controls
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;

        // Sun
        const sunGeometry = new THREE.SphereGeometry(20, 32, 32);
        const sunMaterial = new THREE.MeshStandardMaterial({ emissive: 0xffff00, emissiveIntensity: 1 });
        const sun = new THREE.Mesh(sunGeometry, sunMaterial);
        scene.add(sun);

        const sunLight = new THREE.PointLight(0xffffff, 3, 0, 0);
        sun.add(sunLight);

        // Planets Data
        const planetsData = [
            { name: 'Mercury', size: 3, distance: 35, color: 0x8c8c8c, speed: 0.004, rotationSpeed: 0.005 },
            { name: 'Venus', size: 5, distance: 60, color: 0xa5a5a5, speed: 0.002, rotationSpeed: 0.002 },
            { name: 'Earth', size: 6, distance: 90, color: 0x0077ff, speed: 0.001, rotationSpeed: 0.01 },
            { name: 'Mars', size: 4, distance: 130, color: 0xff5733, speed: 0.0008, rotationSpeed: 0.012 },
            { name: 'Jupiter', size: 12, distance: 200, color: 0xffa500, speed: 0.0004, rotationSpeed: 0.02 },
            { name: 'Saturn', size: 10, distance: 280, color: 0xf0e68c, speed: 0.0003, rotationSpeed: 0.018 },
            { name: 'Uranus', size: 7, distance: 360, color: 0x00ffff, speed: 0.0002, rotationSpeed: 0.015 },
            { name: 'Neptune', size: 7, distance: 440, color: 0x0000ff, speed: 0.0001, rotationSpeed: 0.016 },
        ];

        const planets: { mesh: THREE.Mesh, pivot: THREE.Object3D, speed: number, rotationSpeed: number }[] = [];

        planetsData.forEach(data => {
            const planetGeometry = new THREE.SphereGeometry(data.size, 32, 32);
            const planetMaterial = new THREE.MeshStandardMaterial({ color: data.color, roughness: 0.8 });
            const planet = new THREE.Mesh(planetGeometry, planetMaterial);
            
            const pivot = new THREE.Object3D();
            sun.add(pivot);
            pivot.add(planet);
            
            planet.position.x = data.distance;
            planets.push({ mesh: planet, pivot, speed: data.speed, rotationSpeed: data.rotationSpeed });
        });

        // Animation Loop
        const animate = () => {
            requestAnimationFrame(animate);

            sun.rotation.y += 0.001;

            planets.forEach(p => {
                p.pivot.rotation.y += p.speed;
                p.mesh.rotation.y += p.rotationSpeed;
            });

            controls.update();
            renderer.render(scene, camera);
        };

        animate();

        // Handle Resize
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
        };
    }, []);

    return <div ref={mountRef} className="solar-system-mount" />;
};

export default SolarSystem;
