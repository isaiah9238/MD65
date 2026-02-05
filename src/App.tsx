import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MuiShowcase from './pages/MuiShowcase';
import LightShow from './pages/LightShow'; // Import the new component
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
            <Link to="/lightshow">Light Show</Link> {/* Add the new link */}
          </li>
        </ul>
      </nav>
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mui" element={<MuiShowcase />} />
          <Route path="/lightshow" element={<LightShow />} /> {/* Add the new route */}
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
