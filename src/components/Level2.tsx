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
  { id: 'vela', offering: '🕯️', offeringText: 'Vela', meaning: 'Luz', meaningText: 'Luz que guía' },
  { id: 'pan', offering: '🍞', offeringText: 'Pan', meaning: 'Afecto', meaningText: 'Alimento del alma' },
  { id: 'flor', offering: '🌼', offeringText: 'Flor', meaning: 'Guía', meaningText: 'Camino a casa' }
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
        content: pair.meaning,
        emoji: '✨',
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
            onShowXolo(`¡Perfecto! ${pairInfo.offering} ${pairInfo.offeringText} representa ${pairInfo.meaning}.`);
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
    <div className="min-h-screen p-4">
      {/* Pétalos de fondo */}
      <div className="floating-petals">
        {Array.from({ length: 10 }, (_, i) => (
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

      <div className="max-w-4xl mx-auto relative z-20">
        {/* Header del nivel */}
        <div className="text-center mb-8 content-fade-in">
          <div className="level-icon text-6xl mb-4">💀</div>
          <h1 className="text-3xl font-bold title-glow mb-2">
            Memoria en Calacas
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow">
            Encuentra los 3 pares de cartas antes de que termine el tiempo
          </p>
        </div>

        {/* Debug info */}
        <div className="text-center mb-4">
          <div className="bg-black bg-opacity-50 rounded p-2 inline-block">
            <p className="text-yellow-100 text-sm">
              🐛 Debug: Iniciado={isGameStarted ? 'Sí' : 'No'} | Activo={isGameActive ? 'Sí' : 'No'} | Cartas={cards.length}
            </p>
          </div>
        </div>

        {/* Panel de control */}
        <div className="text-center mb-12">
          <div className="level-card inline-block">
            <div className="flex items-center justify-center space-x-8 px-6 py-4">
              {/* Timer */}
              <div className="flex items-center space-x-2">
                <span className="text-2xl">⏰</span>
                <span className={`text-2xl font-bold font-mono ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-yellow-400'
                  }`}>
                  {timeLeft.toString().padStart(2, '0')}s
                </span>
              </div>

              {/* Progreso */}
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🎯</span>
                <span className="text-xl font-bold text-yellow-400">
                  Pares: {matchedPairs.length}/3
                </span>
              </div>

              {/* Botón principal */}
              <button
                onClick={startGame}
                className="bg-gradient-to-r from-yellow-500 to-yellow-600 text-purple-900 font-bold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 text-lg"
                style={{
                  zIndex: 1000,
                  position: 'relative',
                  minWidth: '160px'
                }}
              >
                {!isGameStarted ? '🎮 Iniciar Juego' : '🔄 Reiniciar'}
              </button>
            </div>
          </div>
        </div>

        {/* Área de juego */}
        <div className="level-card">
          <h3 className="text-2xl font-bold text-yellow-400 mb-8 text-center">
            Encuentra las Parejas: Ofrenda ↔ Significado
          </h3>

          {!isGameStarted ? (
            <div className="text-center py-16">
              <div className="text-8xl mb-6">🎴</div>
              <p className="text-yellow-100 text-xl mb-8">
                Presiona "Iniciar Juego" para comenzar el desafío de memoria
              </p>
              <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mb-8">
                {MEMORY_PAIRS.map(pair => (
                  <div key={pair.id} className="text-center p-4 bg-yellow-400 bg-opacity-10 rounded-lg border border-yellow-400 border-opacity-30">
                    <div className="text-4xl mb-3">{pair.offering}</div>
                    <div className="text-sm text-yellow-100 font-semibold">
                      {pair.offeringText} ↔ {pair.meaning}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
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
                >
                  <div className="memory-card-inner">
                    {/* Parte trasera */}
                    <div className="memory-card-back">
                      <div className="text-4xl">🎴</div>
                      <div className="text-sm font-bold text-purple-900 mt-2">
                        Memoria
                      </div>
                    </div>

                    {/* Parte delantera */}
                    <div className="memory-card-front">
                      <div className="text-4xl mb-2">{card.emoji}</div>
                      <div className="text-sm font-bold text-purple-900">
                        {card.content}
                      </div>
                      {card.type === 'meaning' && (
                        <div className="text-xs text-purple-700 mt-1">
                          {MEMORY_PAIRS.find(p => p.id === card.pairId)?.meaningText}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Instrucciones */}
          <div className="mt-8 text-center">
            <div className="level-card inline-block max-w-3xl bg-opacity-50">
              <p className="text-yellow-100 text-base">
                💡 <strong>Instrucciones:</strong> Haz clic en las cartas para voltearlas.
                Encuentra los pares que se corresponden: cada ofrenda con su significado espiritual.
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