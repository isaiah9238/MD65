import React from 'react';
import './ThreeDeeCube.css';

const ThreeDeeCube: React.FC = () => {
  return (
    <div className="three-dee-cube-container">
      <div className="cube">
        <div className="face front"></div>
        <div className="face back"></div>
        <div className="face right"></div>
        <div className="face left"></div>
        <div className="face top"></div>
        <div className="face bottom"></div>
      </div>
    </div>
  );
};

export default ThreeDeeCube;
