import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div>
      <h1>Welcome to the Component Showcase</h1>
      <p>This application is a living gallery of UI components, built to demonstrate various libraries and styling techniques in React.</p>
      <ul>
        <li><Link to="/mui">Material-UI Showcase</Link></li>
        <li><Link to="/lightshow">Light Show</Link></li>
        <li><Link to="/ai-lightshow">AI Light Show</Link></li>
        <li><Link to="/opposing-waves">Opposing Waves</Link></li>
        <li><Link to="/factorial-spiral">Factorial Spiral</Link></li>
        <li><Link to="/polygon-generator">Polygon Generator</Link></li>
        <li><Link to="/lissajous-lab">Lissajous Lab</Link></li>
        <li><Link to="/universal-wave-lab">Universal Wave Lab</Link></li>
        <li><Link to="/three-dee-cube">3D Cube</Link></li>
        <li><Link to="/three-dee-sphere">3D Sphere</Link></li>
        <li><Link to="/three-dee-torus">3D Torus</Link></li>
        <li><Link to="/three-dee-ellipsoid">3D Ellipsoid</Link></li>
        <li><Link to="/mobius-strip">Mobius Strip</Link></li>
        <li><Link to="/three-dee-cylinder">3D Cylinder</Link></li>
      </ul>
    </div>
  );
};

export default Home;
