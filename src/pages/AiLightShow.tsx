import React, { useState, useCallback, useEffect } from 'react';
import './AiLightShow.css';
import { FONT } from './font';

const words = [
  'HELLO', 'WORLD', 'REACT', 'GEMINI', 'PIXEL', 'CODE', 'SPACE', 'EARTH', 'WATER', 'FIRE',
  'LIGHT', 'SOUND', 'HORSE', 'MUSIC', 'DREAM', 'POWER', 'MAGIC', 'FUTURE', 'CLOUD', 'OCEAN'
];
const GRID_SIZE = 32;

// --- Centered Word Renderer ---
const renderWord = (word: string): boolean[] => {
  const grid = Array(GRID_SIZE * GRID_SIZE).fill(false);
  
  let totalWidth = 0;
  let letterHeight = 5;
  for (const char of word) {
    const letter = FONT[char];
    if (letter) {
      totalWidth += letter[0].length + 1;
      letterHeight = letter.length;
    }
  }
  totalWidth -= 1; 

  let x = Math.floor((GRID_SIZE - totalWidth) / 2);
  const y = Math.floor((GRID_SIZE - letterHeight) / 2);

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
      x += letter[0].length + 1; 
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
    
    // NEW: Animation frame for the background wave
    const [frame, setFrame] = useState(0);

    // NEW: The animation loop timer (Ticks every 80ms)
    useEffect(() => {
        const timer = setInterval(() => {
            setFrame(prev => prev + 1);
        }, 80);
        return () => clearInterval(timer);
    }, []);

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
            setTimeout(chooseNewWord, 2000); 
        } else {
            setGameState(prev => ({ ...prev, message: 'Incorrect. Try again.' }));
        }
    };

    // NEW: Merge the static word with the dynamic expanding wave
    const displayLights = gameState.lights.map((isWordPixel, index) => {
        if (isWordPixel) return true; // Keep the word illuminated

        const row = Math.floor(index / GRID_SIZE);
        
        // Calculate how far this row is from the absolute center (row 15.5)
        const distanceFromCenter = Math.abs(row - 15.5); 
        
        // The wave expands outwards. 
        // We use modulo 24 so the wave travels off the 16-row edge, 
        // giving a brief pause before the next wave starts at the center.
        const currentWaveRadius = frame % 24; 
        
        // If the row's distance matches the expanding radius, light it up!
        return Math.floor(distanceFromCenter) === currentWaveRadius;
    });

    return (
        <div className="ai-light-show">
            <h1>AI Pixel Show</h1>
            <p className="message">{gameState.message}</p>
            <div className="light-grid">
                {/* Note: We map over displayLights here instead of gameState.lights */}
                {displayLights.map((isOn, index) => (
                    <div key={index} className={`light ${isOn ? 'on' : 'off'}`} />
                ))}
            </div>
            <div className="controls">
                <input
                    type="text"
                    value={userInput}
                    onChange={handleUserInput}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSubmit();
                    }}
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