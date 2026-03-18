
import React from 'react';
import './Scoreboard.css';

interface Frame {
  rolls: (number | string)[];
  score: number | null;
}

interface ScoreboardProps {
  scores: Frame[];
  totalScore: number;
}

const Scoreboard: React.FC<ScoreboardProps> = ({ scores, totalScore }) => {
  return (
    <div className="scoreboard">
      <table>
        <thead>
          <tr>
            {scores.map((_, index) => (
              <th key={index} colSpan={index === 9 ? 3 : 2}>
                Frame {index + 1}
              </th>
            ))}
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            {scores.map((frame, index) => (
              <React.Fragment key={index}>
                <td className="roll">{frame.rolls[0] !== undefined ? frame.rolls[0] : ''}</td>
                <td className="roll">{frame.rolls[1] !== undefined ? frame.rolls[1] : ''}</td>
                {index === 9 && <td className="roll">{frame.rolls[2] !== undefined ? frame.rolls[2] : ''}</td>}
              </React.Fragment>
            ))}
            <td rowSpan={2}>{totalScore}</td>
          </tr>
          <tr>
            {scores.map((frame, index) => (
              <td key={index} colSpan={index === 9 ? 3 : 2} className="score">
                {frame.score !== null ? frame.score : ''}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Scoreboard;
