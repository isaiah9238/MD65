import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MuiShowcase from './pages/MuiShowcase';
import MantineShowcase from './pages/MantineShowcase';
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
import SolarSystem from './pages/SolarSystem';
import Serpentine from './pages/Serpentine';
import ParticleFountain from './pages/ParticleFountain';
import WarpSpeed from './pages/WarpSpeed';
import BowlingAlley from './pages/BowlingAlley';
import SolarFlyby from './pages/SolarFlyby';
import { FaHome, FaPalette, FaLightbulb, FaRobot, FaWaveSquare, FaInfinity, FaDrawPolygon, FaChartLine, FaCubes, FaGlobe, FaRing, FaEllipsisH, FaRocket, FaBowlingBall } from 'react-icons/fa';
import { GiWaveCrest, GiSnake, GiFountain } from "react-icons/gi";
import { BsTriangle } from 'react-icons/bs';
import { IoMdPlanet } from 'react-icons/io';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <nav className="sidebar">
          <ul>
            <li><Link to="/"><FaHome /><span>Home</span></Link></li>
            <li><Link to="/mui"><FaPalette /><span>Material-UI</span></Link></li>
            <li><Link to="/mantine"><FaPalette /><span>Mantine</span></Link></li>
            <li><Link to="/lightshow"><FaLightbulb /><span>Light Show</span></Link></li>
            <li><Link to="/ai-lightshow"><FaRobot /><span>AI Light Show</span></Link></li>
            <li><Link to="/opposing-waves"><FaWaveSquare /><span>Opposing Waves</span></Link></li>
            <li><Link to="/factorial-spiral"><FaInfinity /><span>Factorial Spiral</span></Link></li>
            <li><Link to="/polygon-generator"><FaDrawPolygon /><span>Polygon Generator</span></Link></li>
            <li><Link to="/lissajous-lab"><FaChartLine /><span>Lissajous Lab</span></Link></li>
            <li><Link to="/universal-wave-lab"><GiWaveCrest /><span>Universal Wave Lab</span></Link></li>
            <li><Link to="/three-dee-cube"><FaCubes /><span>3D Cube</span></Link></li>
            <li><Link to="/three-dee-sphere"><FaGlobe /><span>3D Sphere</span></Link></li>
            <li><Link to="/three-dee-torus"><FaRing /><span>3D Torus</span></Link></li>
            <li><Link to="/three-dee-ellipsoid"><FaEllipsisH /><span>3D Ellipsoid</span></Link></li>
            <li><Link to="/mobius-strip"><FaInfinity /><span>Mobius Strip</span></Link></li>
            <li><Link to="/three-dee-cylinder"><FaRing /><span>3D Cylinder</span></Link></li>
            <li><Link to="/three-dee-pyramid"><BsTriangle /><span>3D Pyramid</span></Link></li>
            <li><Link to="/solar-system"><IoMdPlanet /><span>Solar System</span></Link></li>
            <li><Link to="/serpentine"><GiSnake /><span>Serpentine</span></Link></li>
            <li><Link to="/particle-fountain"><GiFountain /><span>Particle Fountain</span></Link></li>
            <li><Link to="/warp-speed"><FaRocket /><span>Warp Speed</span></Link></li>
            <li><Link to="/bowling-alley"><FaBowlingBall /><span>Bowling Alley</span></Link></li>
            <li><Link to="/solar-flyby"><IoMdPlanet /><span>Solar Fly-by</span></Link></li>
          </ul>
        </nav>
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/mui" element={<MuiShowcase />} />
            <Route path="/mantine" element={<MantineShowcase />} />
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
            <Route path="/solar-system" element={<SolarSystem />} />
            <Route path="/serpentine" element={<Serpentine />} />
            <Route path="/particle-fountain" element={<ParticleFountain />} />
            <Route path="/warp-speed" element={<WarpSpeed />} />
            <Route path="/bowling-alley" element={<BowlingAlley />} />
            <Route path="/solar-flyby" element={<SolarFlyby />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
