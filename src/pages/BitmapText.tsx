import React from 'react';
import { FONT as font } from './font';

interface BitmapTextProps {
  text: string;
}

const BitmapText: React.FC<BitmapTextProps> = ({ text }) => {
  const charWidth = 5;
  const charHeight = 7;
  const charSpacing = 1;
  const scale = 5;

  return (
    <div style={{ display: 'flex' }}>
      {text.split('').map((char, charIndex) => {
        const charData = font[char.toUpperCase()];
        if (!charData) {
            return <div key={charIndex} style={{ width: `${charWidth * scale}px` }} />;
        }

        return (
          <div
            key={charIndex}
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${charWidth}, ${scale}px)`,
              gridGap: 0,
              marginRight: `${charSpacing * scale}px`,
            }}
          >
            {charData.map((row, rowIndex) =>
              row.map((col, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  style={{
                    width: `${scale}px`,
                    height: `${scale}px`,
                    backgroundColor: col ? 'white' : 'transparent',
                  }}
                />
              ))
            )}
          </div>
        );
      })}
    </div>
  );
};

export default BitmapText;
