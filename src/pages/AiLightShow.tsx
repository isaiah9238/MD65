import React, { useState, useEffect } from 'react';
import './AiLightShow.css';

const words = ['A', 'HI', 'CODE', 'GEMINI'];

const AiLightShow: React.FC = () => {
  const [level, setLevel] = useState(0);
  const [lights, setLights] = useState([false]);
  const [userInput, setUserInput] = useState('');
  const [message, setMessage] = useState('');
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    const word = words[level];
    if (word) {
      const newLights = word.split('').map(char => char === ' ' ? false : true);
      setLights(newLights);
    }
  }, [level]);

  const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserInput(e.target.value.toUpperCase());
  };

  const handleSubmit = () => {
    if (userInput === words[level]) {
      if (level < words.length - 1) {
        setLevel(level + 1);
        setUserInput('');
        setMessage('Correct! Level up!');
      } else {
        setMessage('You are a master communicator!');
        setGameOver(true);
      }
    } else {
      setMessage('Incorrect. Try again.');
    }
  };

  const handleRestart = () => {
    setLevel(0);
    setUserInput('');
    setMessage('');
    setGameOver(false);
  }

  return (
    <div className="ai-light-show">
      <h1>AI Light Show</h1>
      <p>Level: {level + 1}</p>
      <div className="light-grid">
        {lights.map((isOn, index) => (
          <div key={index} className={`light ${isOn ? 'on' : 'off'}`} />
        ))}
      </div>
      <div className="controls">
        <input
          type="text"
          value={userInput}
          onChange={handleUserInput}
          placeholder="Enter your message..."
          disabled={gameOver}
        />
        <button onClick={handleSubmit} disabled={gameOver}>Send</button>
      </div>
      {message && <p className="message">{message}</p>}
      {gameOver && <button onClick={handleRestart}>Play Again</button>}
    </div>
  );
};

export default AiLightShow;
