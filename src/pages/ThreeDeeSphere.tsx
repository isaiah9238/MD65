import React from 'react';
import './ThreeDeeSphere.css';

const ThreeDeeSphere: React.FC = () => {
  const rings = [];
  for (let i = 0; i < 20; i++) {
    rings.push(<div key={i} className="ring"></div>);
  }

  return (
    <div className="three-dee-sphere-container">
      <div className="sphere">
        {rings}
      </div>
    </div>
  );
};

export default ThreeDeeSphere;
