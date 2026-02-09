import React, { useState, useCallback } from 'react';
import './AiLightShow.css';
import { FONT } from './font';

const words = [
  'HELLO', 'WORLD', 'REACT', 'GEMINI', 'PIXEL', 'CODE', 'SPACE', 'EARTH', 'WATER', 'FIRE',
  'LIGHT', 'SOUND', 'HORSE', 'MUSIC', 'DREAM', 'POWER', 'MAGIC', 'FUTURE', 'CLOUD', 'OCEAN'
];
const GRID_SIZE = 32;

// --- Helper function to render a word on the grid ---
const renderWord = (word: string): boolean[] => {
  const grid = Array(GRID_SIZE * GRID_SIZE).fill(false);
  let x = 2; // Starting x position
  const y = 10; // Starting y position

  for (const char of word) {
    const letter = FONT[char];
    if (letter) {
      for (let row = 0; row < letter.length; row++) {
        for (let col = 0; col < letter[row].length; col++) {
          if (letter[row][col] === 1) {
            const index = (y + row) * GRID_SIZE + (x + col);
            if (index < grid.length) {
              grid[index] = true;
            }
          }
        }
      }
      x += letter[0].length + 1; // Move to the next letter position
    }
  }
  return grid;
};

const AiLightShow: React.FC = () => {
    const [gameState, setGameState] = useState(() => {
        const initialWord = words[Math.floor(Math.random() * words.length)];
        return {
            currentWord: initialWord,
            lights: renderWord(initialWord),
            message: 'A new word has been drawn. What is it?',
        };
    });
    const [userInput, setUserInput] = useState('');

    const chooseNewWord = useCallback(() => {
        const newWord = words[Math.floor(Math.random() * words.length)];
        setGameState({
            currentWord: newWord,
            lights: renderWord(newWord),
            message: 'A new word has been drawn. What is it?',
        });
        setUserInput('');
    }, []);

    const handleUserInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setUserInput(e.target.value.toUpperCase());
    };

    const handleSubmit = () => {
        if (userInput === gameState.currentWord) {
            setGameState(prev => ({ ...prev, message: 'Correct! You are a master decoder!' }));
            setTimeout(chooseNewWord, 2000); // Move to the next word after 2 seconds
        } else {
            setGameState(prev => ({ ...prev, message: 'Incorrect. Try again.' }));
        }
    };

    return (
        <div className="ai-light-show">
            <h1>AI Pixel Show</h1>
            <p className="message">{gameState.message}</p>
            <div className="light-grid">
                {gameState.lights.map((isOn, index) => (
                    <div key={index} className={`light ${isOn ? 'on' : 'off'}`} />
                ))}
            </div>
            <div className="controls">
                <input
                    type="text"
                    value={userInput}
                    onChange={handleUserInput}
                    placeholder="Decode the drawing..."
                />
                <button onClick={handleSubmit}>Submit</button>
            </div>
            <button onClick={chooseNewWord} style={{ marginTop: '10px' }}>
                Next Word
            </button>
        </div>
    );
};

export default AiLightShow;