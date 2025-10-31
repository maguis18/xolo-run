import { useState, useEffect, useRef } from 'react';

interface MemoryCard {
  id: string;
  type: 'offering' | 'meaning';
  content: string;
  emoji: string;
  pairId: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface Level2Props {
  onComplete: () => void;
  onFail: () => void;
  onShowXolo: (message: string) => void;
  onBack?: () => void;
  onNextLevel?: () => void;
}

const MEMORY_PAIRS = [
  { id: 'vela', offering: '🕯️', offeringText: 'Vela', meaning: '💡', meaningText: 'Luz que guía' },
  { id: 'pan', offering: '🍞', offeringText: 'Pan', meaning: '❤️', meaningText: 'Alimento del alma' },
  { id: 'flor', offering: '🌼', offeringText: 'Flor', meaning: '🧭', meaningText: 'Camino a casa' }
];

export function Level2({ onComplete, onFail, onShowXolo, onBack, onNextLevel }: Level2Props) {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isGameStarted, setIsGameStarted] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Inicializar cartas
  useEffect(() => {
    initializeCards();
  }, []);

  const initializeCards = () => {
    const newCards: MemoryCard[] = [];

    MEMORY_PAIRS.forEach(pair => {
      // Carta de ofrenda
      newCards.push({
        id: `${pair.id}-offering`,
        type: 'offering',
        content: pair.offeringText,
        emoji: pair.offering,
        pairId: pair.id,
        isFlipped: false,
        isMatched: false
      });

      // Carta de significado
      newCards.push({
        id: `${pair.id}-meaning`,
        type: 'meaning',
        content: pair.meaningText,
        emoji: pair.meaning,
        pairId: pair.id,
        isFlipped: false,
        isMatched: false
      });
    });

    // Mezclar cartas
    const shuffledCards = newCards.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
  };

  // Timer
  useEffect(() => {
    if (isGameActive && timeLeft > 0) {
      timerRef.current = window.setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && isGameActive) {
      // Tiempo agotado
      setIsGameActive(false);
      onShowXolo('El tiempo se agotó, pero no te desanimes. Cada intento te acerca más a la memoria.');
      setTimeout(() => {
        onFail();
      }, 3000);
    }

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [isGameActive, timeLeft, onFail, onShowXolo]);

  // Verificar victoria
  useEffect(() => {
    if (matchedPairs.length === 3 && isGameActive) {
      setIsGameActive(false);
      onShowXolo('¡Excelente memoria! Has encontrado todos los pares. El pan de muerto es tuyo.');
      setTimeout(() => {
        onComplete();
      }, 3000);
    }
  }, [matchedPairs.length, isGameActive, onComplete, onShowXolo]);

  const startGame = () => {
    console.log('🎮 Iniciando juego...');
    setIsGameStarted(true);
    setIsGameActive(true);
    setTimeLeft(30);
    setMatchedPairs([]);
    setFlippedCards([]);

    // Resetear cartas
    setCards(prev => prev.map(card => ({
      ...card,
      isFlipped: false,
      isMatched: false
    })));

    onShowXolo('¡Comienza el juego de la memoria! Encuentra los pares antes de que termine el tiempo.');
  };

  const handleCardClick = (cardId: string) => {
    console.log('Card clicked:', cardId, 'isGameActive:', isGameActive);

    if (!isGameActive) return;

    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;

    if (flippedCards.length === 2) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    // Voltear la carta
    setCards(prev => prev.map(c =>
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));

    if (newFlippedCards.length === 2) {
      const [firstCardId, secondCardId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstCardId);
      const secondCard = cards.find(c => c.id === secondCardId);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        // ¡Par encontrado!
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            c.pairId === firstCard.pairId ? { ...c, isMatched: true } : c
          ));
          setMatchedPairs(prev => [...prev, firstCard.pairId]);
          setFlippedCards([]);

          const pairInfo = MEMORY_PAIRS.find(p => p.id === firstCard.pairId);
          if (pairInfo) {
            onShowXolo(`¡Perfecto! ${pairInfo.offering} ${pairInfo.offeringText} representa ${pairInfo.meaningText}.`);
          }
        }, 500);
      } else {
        // No coinciden
        setTimeout(() => {
          setCards(prev => prev.map(c =>
            newFlippedCards.includes(c.id) ? { ...c, isFlipped: false } : c
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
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
            💀
          </div>
        ))}
      </div>

      {/* Header con vidas y timer */}
      <div className="absolute top-4 left-4 right-4 z-30">
        <div className="flex justify-between items-center">
          {/* Mensaje principal */}
          <div className="flex-1 text-center">
            <p className="text-white text-lg font-medium">
              Los recuerdos viven en tu mente. Encuentra los pares antes de que el tiempo se agote.
            </p>
          </div>
          
          {/* Vidas */}
          <div className="flex items-center space-x-2 bg-black bg-opacity-50 rounded-full px-4 py-2">
            <span className="text-white text-sm font-bold">VIDAS</span>
            <div className="flex space-x-1">
              {[1, 2, 3].map((heart) => (
                <span key={heart} className="text-red-500 text-xl">❤️</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Timer central */}
      <div className="absolute top-20 left-1/2 transform -translate-x-1/2 z-30">
        <div className="bg-black bg-opacity-70 rounded-2xl px-6 py-3 border-2 border-yellow-500">
          <div className="flex items-center space-x-2">
            <span className="text-yellow-500 text-2xl">⏰</span>
            <span className={`text-3xl font-bold font-mono ${
              timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-yellow-400'
            }`}>
              {timeLeft.toString().padStart(2, '0')}s
            </span>
          </div>
        </div>
      </div>

      {/* Área principal del juego */}
      <div className="flex items-center justify-center min-h-screen p-4 pt-32 pb-20">
        <div className="w-full max-w-xl">
          {!isGameStarted ? (
            /* Pantalla de inicio */
            <div className="text-center">
              <div className="text-8xl mb-6">💀</div>
              <h1 className="text-4xl font-bold text-white mb-4 title-glow">
                Memoria en Calacas
              </h1>
              <p className="text-gray-300 text-xl mb-8">
                Encuentra los 3 pares de cartas antes de que termine el tiempo
              </p>
              
              <button
                onClick={startGame}
                className="game-button text-xl px-8 py-4"
              >
                🎮 Iniciar Juego
              </button>

              {/* Preview de pares */}
              <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto">
                {MEMORY_PAIRS.map(pair => (
                  <div key={pair.id} className="bg-purple-800 bg-opacity-50 rounded-lg p-3 border border-purple-600">
                    <div className="text-2xl mb-2">{pair.offering}</div>
                    <div className="text-lg">{pair.meaning}</div>
                    <div className="text-xs text-gray-300 mt-1">
                      {pair.meaningText}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Área de juego activa */
            <div>
              {/* Grid de cartas - 2 filas x 3 columnas */}
              <div className="memory-game-grid mb-8">
                {cards.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => handleCardClick(card.id)}
                    className={`
                      memory-game-card cursor-pointer
                      ${card.isFlipped || card.isMatched ? 'flipped' : ''}
                      ${card.isMatched ? 'matched' : ''}
                      ${!isGameActive ? 'disabled' : ''}
                    `}
                    style={{ aspectRatio: '1', minHeight: '120px' }}
                  >
                    <div className="memory-card-inner">
                      {/* Parte trasera - Calavera */}
                      <div className="memory-card-back bg-gradient-to-br from-purple-600 to-purple-800 border-2 border-purple-400">
                        <div className="text-5xl">💀</div>
                      </div>

                      {/* Parte delantera - Contenido */}
                      <div className="memory-card-front bg-gradient-to-br from-purple-600 to-purple-800 border-2 border-purple-400">
                        <div className="text-4xl mb-2">{card.emoji}</div>
                        <div className="text-sm font-bold text-white">
                          {card.content}
                        </div>
                        {card.type === 'meaning' && (
                          <div className="text-xs text-purple-200 mt-1">
                            {MEMORY_PAIRS.find(p => p.id === card.pairId)?.meaningText}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Contador de progreso */}
              <div className="text-center">
                <div className="bg-black bg-opacity-50 rounded-full px-6 py-2 inline-block">
                  <div className="flex items-center space-x-2">
                    <span className="text-yellow-500 text-xl">⚡</span>
                    <span className="text-white font-bold">
                      {matchedPairs.length}/3 pares encontrados
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Botón de reinicio en la esquina inferior derecha */}
      {isGameStarted && (
        <div className="absolute bottom-4 right-4 z-30">
          <button
            onClick={startGame}
            className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            🔄 Reiniciar
          </button>
        </div>
      )}

      {/* Botones de navegación en la esquina inferior izquierda */}
      <div className="absolute bottom-4 left-4 z-30 flex space-x-2">
        {onBack && (
          <button
            onClick={onBack}
            className="back-button"
          >
            ← Volver
          </button>
        )}
      </div>
    </div>
  );
}