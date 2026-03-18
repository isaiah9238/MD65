import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
// @ts-expect-error -- no type definitions available
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import './Serpentine.css';

const Serpentine: React.FC = () => {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const mount = mountRef.current;
        if (!mount) return;

        // Scene, Camera, and Renderer
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, mount.clientWidth / mount.clientHeight, 0.1, 1000);
        camera.position.z = 100;

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(mount.clientWidth, mount.clientHeight);
        mount.appendChild(renderer.domElement);

        // Controls
        const controls = new OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;

        // Create a serpentine path
        const curve = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-50, 0, 0),
            new THREE.Vector3(-40, 20, -5),
            new THREE.Vector3(-20, -10, 10),
            new THREE.Vector3(0, 5, -10),
            new THREE.Vector3(20, 15, 5),
            new THREE.Vector3(40, -15, -5),
            new THREE.Vector3(50, 0, 0)
        ]);

        // Custom Tapered Tube Geometry
        const tubeSegments = 200;
        const radialSegments = 16;
        const tubeRadius = 4;
        const taperLength = 0.2; // 20% of the tube will be tapered at each end

        const geometry = new THREE.BufferGeometry();
        const positions = [];
        const uvs = [];

        const tempTube = new THREE.TubeGeometry(curve, tubeSegments, 1, radialSegments, false);
        const { normals, binormals } = tempTube;

        for (let i = 0; i <= tubeSegments; i++) {
            const u = i / tubeSegments;
            let currentRadius = tubeRadius;

            if (u < taperLength) {
                currentRadius = THREE.MathUtils.mapLinear(u, 0, taperLength, 0.1, tubeRadius);
            } else if (u > 1 - taperLength) {
                currentRadius = THREE.MathUtils.mapLinear(u, 1 - taperLength, 1, tubeRadius, 0.1);
            }

            const P = curve.getPointAt(u);
            const N = normals[i];
            const B = binormals[i];

            for (let j = 0; j <= radialSegments; j++) {
                const v = j / radialSegments;
                const angle = v * Math.PI * 2;

                const x = Math.cos(angle) * N.x + Math.sin(angle) * B.x;
                const y = Math.cos(angle) * N.y + Math.sin(angle) * B.y;
                const z = Math.cos(angle) * N.z + Math.sin(angle) * B.z;

                positions.push(P.x + currentRadius * x, P.y + currentRadius * y, P.z + currentRadius * z);
                uvs.push(u, v);
            }
        }

        const indices = [];
        for (let i = 0; i < tubeSegments; i++) {
            for (let j = 0; j < radialSegments; j++) {
                const a = i * (radialSegments + 1) + j;
                const b = a + radialSegments + 1;
                const c = a + 1;
                const d = b + 1;

                indices.push(a, b, d);
                indices.push(a, d, c);
            }
        }

        geometry.setIndex(indices);
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
        geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        geometry.computeVertexNormals();

        const shaderMaterial = new THREE.ShaderMaterial({
            uniforms: {
                color1: { value: new THREE.Color(0x800080) }, // Purple
                color2: { value: new THREE.Color(0xFFFF00) }, // Yellow
                time: { value: 0.0 }
            },
            vertexShader: `
                varying vec2 vUv;
                void main() {
                    vUv = uv;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 color1;
                uniform vec3 color2;
                uniform float time;
                varying vec2 vUv;

                void main() {
                    float segment = mod((vUv.x + time) * 20.0, 1.0);
                    vec3 color = mix(color1, color2, step(0.5, segment));
                    gl_FragColor = vec4(color, 1.0);
                }
            `,
            side: THREE.DoubleSide
        });

        const serpentine = new THREE.Mesh(geometry, shaderMaterial);
        scene.add(serpentine);

        // Lighting
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        scene.add(ambientLight);

        // Animation Loop
        const clock = new THREE.Clock();
        const animate = () => {
            requestAnimationFrame(animate);

            const delta = clock.getDelta();
            shaderMaterial.uniforms.time.value += delta * 0.2;
            serpentine.rotation.x += 0.005;
            serpentine.rotation.y += 0.005;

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

    return <div ref={mountRef} className="serpentine-mount" />;
};

export default Serpentine;
