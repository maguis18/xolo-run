import React from 'react';

interface GameHeaderProps {
  lives: number;
  currentLevel: number;
  timer?: number;
}

export const GameHeader: React.FC<GameHeaderProps> = ({ lives, currentLevel, timer }) => {
  const renderLives = () => {
    return Array.from({ length: 3 }, (_, index) => (
      <span key={index} className="text-2xl">
        {index < lives ? '💀' : '🖤'}
      </span>
    ));
  };

  return (
    <header className="flex justify-between items-center p-4 bg-gradient-to-r from-mictlan-purple to-purple-900 border-b-2 border-aztec-gold">
      <div className="flex items-center space-x-2">
        <span className="text-bone-white font-bold">Vidas:</span>
        <div className="flex space-x-1">
          {renderLives()}
        </div>
      </div>
      
      <div className="text-center">
        <span className="text-aztec-gold font-bold text-lg">
          Nivel {currentLevel}/3
        </span>
      </div>
      
      {timer !== undefined && (
        <div className="text-right">
          <span className="text-bone-white font-bold">Tiempo:</span>
          <span className={`ml-2 text-lg font-mono ${timer <= 10 ? 'text-red-400 animate-pulse' : 'text-aztec-gold'}`}>
            {timer.toString().padStart(2, '0')}s
          </span>
        </div>
      )}
    </header>
  );
};