interface GameHeaderProps {
  lives: number;
  currentLevel: number;
  timer?: number;
}

export function GameHeader({ lives, currentLevel, timer }: GameHeaderProps) {
  const renderLives = () => {
    return Array.from({ length: 3 }, (_, index) => (
      <span key={index} className="skull-icon text-2xl">
        {index < lives ? '💀' : '🖤'}
      </span>
    ));
  };

  return (
    <header className="relative z-30 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="level-card">
          <div className="flex justify-between items-center">
            {/* Vidas */}
            <div className="flex items-center space-x-2">
              <span className="text-yellow-100 font-bold">Vidas:</span>
              <div className="flex space-x-1">
                {renderLives()}
              </div>
            </div>
            
            {/* Nivel actual */}
            <div className="text-center">
              <span className="text-yellow-400 font-bold text-lg title-glow">
                Nivel {currentLevel}/3
              </span>
            </div>
            
            {/* Timer (opcional) */}
            {timer !== undefined && (
              <div className="text-right">
                <span className="text-yellow-100 font-bold">Tiempo:</span>
                <span className={`ml-2 text-lg font-mono ${
                  timer <= 10 ? 'text-red-400 animate-pulse' : 'text-yellow-400'
                }`}>
                  {timer.toString().padStart(2, '0')}s
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}