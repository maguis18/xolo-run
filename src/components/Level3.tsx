import { useState, useEffect, useRef } from 'react';

interface Level3Props {
  onComplete: () => void;
  onFail: () => void;
  onShowXolo: (message: string) => void;
  onBack?: () => void;
  onNextLevel?: () => void;
}

export function Level3({ onComplete, onFail, onShowXolo, onBack, onNextLevel }: Level3Props) {
  const [isGameActive, setIsGameActive] = useState(false);
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [successfulJumps, setSuccessfulJumps] = useState(0);
  const [currentStone, setCurrentStone] = useState(0);
  const [stonePosition, setStonePosition] = useState(0);
  const [xoloPosition, setXoloPosition] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [gameSpeed, setGameSpeed] = useState(2000); // Velocidad inicial: 2 segundos
  const [showJumpWindow, setShowJumpWindow] = useState(false);
  
  const gameLoopRef = useRef<number | null>(null);
  const jumpWindowRef = useRef<number | null>(null);

  // Limpiar timers al desmontar
  useEffect(() => {
    return () => {
      if (gameLoopRef.current) {
        window.clearTimeout(gameLoopRef.current);
      }
      if (jumpWindowRef.current) {
        window.clearTimeout(jumpWindowRef.current);
      }
    };
  }, []);

  // Verificar victoria
  useEffect(() => {
    if (successfulJumps === 5 && isGameActive) {
      setIsGameActive(false);
      onShowXolo('¡Increíble! Has cruzado el río Itzcuintlán. La flor de cempasúchil es tuya.');
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  }, [successfulJumps, isGameActive, onComplete, onShowXolo]);

  const startGame = () => {
    console.log('🌊 Iniciando Nivel 3...');
    setIsGameStarted(true);
    setIsGameActive(true);
    setSuccessfulJumps(0);
    setCurrentStone(0);
    setXoloPosition(0);
    setGameSpeed(2000);
    
    onShowXolo('¡Cruza el río saltando en el momento exacto! Necesitas 5 saltos consecutivos.');
    
    // Iniciar el primer ciclo
    setTimeout(() => {
      nextStone();
    }, 1000);
  };

  const nextStone = () => {
    if (!isGameActive) return;
    
    setCurrentStone(prev => prev + 1);
    setStonePosition(0);
    setShowJumpWindow(false);
    
    // Animar la piedra moviéndose
    const animationDuration = gameSpeed;
    const steps = 60; // 60 frames para animación suave
    const stepDuration = animationDuration / steps;
    
    let step = 0;
    const animate = () => {
      if (!isGameActive) return;
      
      step++;
      const progress = step / steps;
      setStonePosition(progress * 100);
      
      // Mostrar ventana de salto en el momento correcto (75-85% del recorrido)
      if (progress >= 0.75 && progress <= 0.85 && !showJumpWindow) {
        setShowJumpWindow(true);
        
        // La ventana de salto dura 300ms
        jumpWindowRef.current = window.setTimeout(() => {
          setShowJumpWindow(false);
          
          // Si no saltó en la ventana, falla
          if (isGameActive && !isJumping) {
            handleMissedJump();
          }
        }, 300);
      }
      
      if (step < steps && isGameActive) {
        gameLoopRef.current = window.setTimeout(animate, stepDuration);
      } else if (isGameActive && !isJumping) {
        // Llegó al final sin saltar
        handleMissedJump();
      }
    };
    
    animate();
  };

  const handleJump = () => {
    if (!isGameActive || isJumping) return;
    
    console.log('🦘 Saltando! Ventana activa:', showJumpWindow);
    
    setIsJumping(true);
    
    if (showJumpWindow) {
      // ¡Salto exitoso!
      setSuccessfulJumps(prev => prev + 1);
      setXoloPosition(prev => prev + 20); // Avanzar el xolo
      
      onShowXolo(`¡Perfecto salto! ${successfulJumps + 1}/5 completados.`);
      
      // Limpiar timer de ventana de salto
      if (jumpWindowRef.current) {
        window.clearTimeout(jumpWindowRef.current);
        setShowJumpWindow(false);
      }
      
      // Aumentar velocidad gradualmente
      setGameSpeed(prev => Math.max(1200, prev - 100));
      
      // Continuar con la siguiente piedra
      setTimeout(() => {
        setIsJumping(false);
        if (successfulJumps + 1 < 5) {
          nextStone();
        }
      }, 800);
      
    } else {
      // Salto fallido (muy temprano o muy tarde)
      setTimeout(() => {
        setIsJumping(false);
        handleMissedJump();
      }, 500);
    }
  };

  const handleMissedJump = () => {
    setIsGameActive(false);
    onShowXolo('El río es traicionero, pero tu amor es más fuerte. Respira e intenta de nuevo.');
    
    setTimeout(() => {
      onFail();
    }, 3000);
  };

  const resetGame = () => {
    setIsGameStarted(false);
    setIsGameActive(false);
    setSuccessfulJumps(0);
    setCurrentStone(0);
    setStonePosition(0);
    setXoloPosition(0);
    setIsJumping(false);
    setGameSpeed(2000);
    setShowJumpWindow(false);
    
    if (gameLoopRef.current) {
      window.clearTimeout(gameLoopRef.current);
    }
    if (jumpWindowRef.current) {
      window.clearTimeout(jumpWindowRef.current);
    }
  };

  return (
    <div className="min-h-screen p-4">
      {/* Pétalos de fondo */}
      <div className="floating-petals">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="petal"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          >
            🌊
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-20">
        {/* Header del nivel */}
        <div className="text-center mb-8 content-fade-in">
          <div className="level-icon text-6xl mb-4">🌊</div>
          <h1 className="text-3xl font-bold title-glow mb-2">
            Itzcuintlán - Cruzar el Río
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow">
            Salta en el momento exacto para cruzar 5 piedras consecutivas
          </p>
        </div>

        {/* Debug info */}
        <div className="text-center mb-4">
          <div className="bg-black bg-opacity-50 rounded p-2 inline-block">
            <p className="text-yellow-100 text-sm">
              🐛 Debug: Iniciado={isGameStarted ? 'Sí' : 'No'} | Activo={isGameActive ? 'Sí' : 'No'} | Piedra={currentStone} | Ventana={showJumpWindow ? 'Sí' : 'No'}
            </p>
          </div>
        </div>

        {/* Panel de control */}
        <div className="text-center mb-12">
          <div className="level-card inline-block">
            <div className="flex items-center justify-center space-x-8 px-6 py-4">
              {/* Progreso */}
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🦘</span>
                <span className="text-xl font-bold text-yellow-400">
                  Saltos: {successfulJumps}/5
                </span>
              </div>
              
              {/* Velocidad */}
              <div className="flex items-center space-x-2">
                <span className="text-2xl">⚡</span>
                <span className="text-lg text-yellow-100">
                  Velocidad: {Math.round((3000 - gameSpeed) / 100)}
                </span>
              </div>
              
              {/* Botón principal */}
              <button
                onClick={!isGameStarted ? startGame : resetGame}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-purple-900 font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg"
                style={{ 
                  zIndex: 1000, 
                  position: 'relative',
                  minWidth: '160px'
                }}
              >
                {!isGameStarted ? '🌊 Iniciar Juego' : '🔄 Reiniciar'}
              </button>
            </div>
          </div>
        </div>

        {/* Área de juego */}
        <div className="level-card">
          <h3 className="text-2xl font-bold text-yellow-400 mb-8 text-center">
            El Río Sagrado
          </h3>
          
          {!isGameStarted ? (
            <div className="text-center py-16">
              <div className="text-8xl mb-6">🐕</div>
              <p className="text-yellow-100 text-xl mb-8">
                Presiona "Iniciar Juego" para comenzar a cruzar el río
              </p>
              <div className="bg-yellow-400 bg-opacity-10 rounded-lg border border-yellow-400 border-opacity-30 p-6 max-w-lg mx-auto">
                <h4 className="text-yellow-400 font-bold mb-4">¿Cómo jugar?</h4>
                <ul className="text-yellow-100 text-left space-y-2">
                  <li>• Observa la piedra moverse por el río</li>
                  <li>• Cuando veas el <span className="text-green-400 font-bold">destello verde</span>, ¡haz clic!</li>
                  <li>• Necesitas 5 saltos perfectos consecutivos</li>
                  <li>• El juego se acelera con cada salto exitoso</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="river-game-area">
              {/* Río */}
              <div className="river-container mb-8">
                <div className="river-background">
                  <div className="river-water">🌊🌊🌊🌊🌊🌊🌊🌊🌊🌊</div>
                </div>
                
                {/* Piedra móvil */}
                <div 
                  className={`stone ${showJumpWindow ? 'jump-window' : ''}`}
                  style={{ 
                    left: `${stonePosition}%`,
                    transition: 'none'
                  }}
                >
                  🪨
                </div>
                
                {/* Xolo */}
                <div 
                  className={`xolo-character ${isJumping ? 'jumping' : ''}`}
                  style={{ 
                    left: `${xoloPosition}%`,
                    transition: 'left 0.8s ease-in-out'
                  }}
                >
                  🐕
                </div>
              </div>
              
              {/* Botón de salto */}
              <div className="text-center mb-8">
                <button
                  onClick={handleJump}
                  disabled={!isGameActive || isJumping}
                  className={`jump-button ${showJumpWindow ? 'jump-window-active' : ''} ${!isGameActive || isJumping ? 'disabled' : ''}`}
                >
                  {showJumpWindow ? '🟢 ¡SALTA AHORA!' : '🦘 Saltar'}
                </button>
              </div>
              
              {/* Indicador de progreso */}
              <div className="progress-stones flex justify-center space-x-4 mb-6">
                {Array.from({ length: 5 }, (_, i) => (
                  <div
                    key={i}
                    className={`stone-indicator ${i < successfulJumps ? 'completed' : i === successfulJumps ? 'current' : 'pending'}`}
                  >
                    {i < successfulJumps ? '✅' : i === successfulJumps ? '🎯' : '⭕'}
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Instrucciones */}
          <div className="mt-8 text-center">
            <div className="level-card inline-block max-w-3xl bg-opacity-50">
              <p className="text-yellow-100 text-base">
                💡 <strong>Instrucciones:</strong> Haz clic en "Saltar" cuando veas el destello verde en la piedra. 
                El timing es crucial: muy temprano o muy tarde y caerás al río.
              </p>
            </div>
          </div>

          {/* Botones de navegación */}
          <div className="mt-8 flex justify-center space-x-4">
            {onBack && (
              <button
                onClick={onBack}
                className="back-button"
              >
                ← Volver
              </button>
            )}
            {onNextLevel && (
              <button
                onClick={onNextLevel}
                className="game-button"
              >
                Siguiente Nivel →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}