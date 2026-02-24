import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MuiShowcase from './pages/MuiShowcase';
import LightShow from './pages/LightShow';
import AiLightShow from './pages/AiLightShow';
import OpposingWaves from './pages/OpposingWaves';
import FactorialSpiral from './pages/FactorialSpiral';
import PolygonGenerator from './pages/PolygonGenerator';
import LissajousLab from './pages/LissajousLab';
import UniversalWaveLab from './pages/UniversalWaveLab';
import ThreeDeeCube from './pages/ThreeDeeCube';
import ThreeDeeSphere from './pages/ThreeDeeSphere';
import ThreeDeeTorus from './pages/ThreeDeeTorus';
import ThreeDeeEllipsoid from './pages/ThreeDeeEllipsoid';
import MobiusStrip from './pages/MobiusStrip';
import ThreeDeeCylinder from './pages/ThreeDeeCylinder';
import ThreeDeePyramid from './pages/ThreeDeePyramid';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/mui">Material-UI</Link>
          </li>
          <li>
            <Link to="/lightshow">Light Show</Link>
          </li>
          <li>
            <Link to="/ai-lightshow">AI Light Show</Link>
          </li>
          <li>
            <Link to="/opposing-waves">Opposing Waves</Link>
          </li>
          <li>
            <Link to="/factorial-spiral">Factorial Spiral</Link>
          </li>
          <li>
            <Link to="/polygon-generator">Polygon Generator</Link>
          </li>
          <li>
            <Link to="/lissajous-lab">Lissajous Lab</Link>
          </li>
          <li>
            <Link to="/universal-wave-lab">Universal Wave Lab</Link>
          </li>
          <li>
            <Link to="/three-dee-cube">3D Cube</Link>
          </li>
          <li>
            <Link to="/three-dee-sphere">3D Sphere</Link>
          </li>
          <li>
            <Link to="/three-dee-torus">3D Torus</Link>
          </li>
          <li>
            <Link to="/three-dee-ellipsoid">3D Ellipsoid</Link>
          </li>
          <li>
            <Link to="/mobius-strip">Mobius Strip</Link>
          </li>
          <li>
            <Link to="/three-dee-cylinder">3D Cylinder</Link>
          </li>
          <li>
            <Link to="/three-dee-pyramid">3D Pyramid</Link>
          </li>
        </ul>
      </nav>
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mui" element={<MuiShowcase />} />
          <Route path="/lightshow" element={<LightShow />} />
          <Route path="/ai-lightshow" element={<AiLightShow />} />
          <Route path="/opposing-waves" element={<OpposingWaves />} />
          <Route path="/factorial-spiral" element={<FactorialSpiral />} />
          <Route path="/polygon-generator" element={<PolygonGenerator />} />
          <Route path="/lissajous-lab" element={<LissajousLab />} />
          <Route path="/universal-wave-lab" element={<UniversalWaveLab />} />
          <Route path="/three-dee-cube" element={<ThreeDeeCube />} />
          <Route path="/three-dee-sphere" element={<ThreeDeeSphere />} />
          <Route path="/three-dee-torus" element={<ThreeDeeTorus />} />
          <Route path="/three-dee-ellipsoid" element={<ThreeDeeEllipsoid />} />
          <Route path="/mobius-strip" element={<MobiusStrip />} />
          <Route path="/three-dee-cylinder" element={<ThreeDeeCylinder />} />
          <Route path="/three-dee-pyramid" element={<ThreeDeePyramid />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
