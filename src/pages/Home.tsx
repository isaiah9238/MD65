import React from 'react';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <h1 className="home-title">Welcome to the Component Showcase</h1>
      <p className="home-subtitle">
        This application is a living gallery of UI components, interactive visualizations, and 3D experiences, all built with React and Three.js. Use the sidebar to explore the different features and experiments.
      </p>
    </div>
  );
};

export default Home;
