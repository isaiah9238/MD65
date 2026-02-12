import React, { useRef, useEffect, useState } from 'react';
import * as THREE from 'three';
import './ThreeDeeTorus.css';

const ThreeDeeTorus: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    canvasRef.current = renderer.domElement;
    currentMount.appendChild(renderer.domElement);

    // Torus Geometry
    // 1. Define Geometry FIRST
    const geometry = new THREE.TorusGeometry(10, 3, 16, 100);

    // 2. Define Colors
    // Replace the old blue colors with your new theme
    const frontColor = new THREE.Color(0x32CD32); // Lime Green
    const backColor = new THREE.Color(0x8B8000);  // Dark Yellow / Gold

    // 3. Define Shader Material
    const material = new THREE.ShaderMaterial({
      uniforms: {
        colorNear: { value: frontColor },
        colorFar: { value: backColor },
        nearDepth: { value: 8.0 },
        farDepth: { value: 30.0 }
      },
      vertexShader: `
        varying float vDepth;
        void main() {
          vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
          vDepth = -viewPosition.z; 
          gl_Position = projectionMatrix * viewPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 colorNear;
        uniform vec3 colorFar;
        uniform float nearDepth;
        uniform float farDepth;
        varying float vDepth;
        void main() {
          float factor = smoothstep(nearDepth, farDepth, vDepth);
          gl_FragColor = vec4(mix(colorNear, colorFar, factor), 1.0);
        }
      `,
      wireframe: true
    });

    // 4. Create Mesh using the variables defined above
    const torus = new THREE.Mesh(geometry, material);
    scene.add(torus);

    // Lighting
    const pointLight = new THREE.PointLight(0xffffff);
    pointLight.position.set(25, 25, 25);
    const ambientLight = new THREE.AmbientLight(0xffffff);
    scene.add(pointLight, ambientLight);

    camera.position.z = 20;

    // Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);
      torus.rotation.x += 0.01;
      torus.rotation.y += 0.01;
      renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    const handleResize = () => {
        const width = currentMount.clientWidth;
        const height = currentMount.clientHeight;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleRecord = () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
    } else {
      const stream = canvasRef.current?.captureStream(60);
      mediaRecorderRef.current = new MediaRecorder(stream!, {
        mimeType: 'video/webm;codecs=vp9'
      });

      chunksRef.current = [];
      mediaRecorderRef.current.ondataavailable = (e) => chunksRef.current.push(e.data);

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `ThreeDeeTorus_${Date.now()}.webm`;
        link.click();
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    }
  };

  return (
    <div>
      <div className="three-dee-torus-container" ref={mountRef} />
      <button onClick={handleRecord} className="record-button">
        {isRecording ? 'Stop Recording' : 'Start Recording'}
      </button>
    </div>
  );
};

export default ThreeDeeTorus;
