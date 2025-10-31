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
    <div className="min-h-screen p-4">
      {/* Pétalos de fondo */}
      <div className="floating-petals">
        {Array.from({ length: 12 }, (_, i) => (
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

      <div className="max-w-4xl mx-auto py-8 relative z-20 content-fade-in">
        {/* Header del nivel */}
        <div className="text-center mb-8">
          <div className="level-icon text-6xl mb-4">💀</div>
          <h1 className="text-3xl font-bold title-glow mb-2">
            Memoria en Calacas
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow">
            Encuentra los pares de ofrendas sagradas antes de que termine el tiempo
          </p>
        </div>

        {/* Barra de progreso superior */}
        <div className="level-card mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">⏰</span>
                <span className={`text-2xl font-bold font-mono ${
                  timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-yellow-400'
                }`}>
                  {timeLeft.toString().padStart(2, '0')}s
                </span>
              </div>
              <div className="w-px h-8 bg-yellow-400 opacity-30"></div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🎯</span>
                <span className="text-xl font-bold text-yellow-400">
                  {matchedPairs.length}/3 pares encontrados
                </span>
              </div>
            </div>
            <div className="lives-display">
              <span className="skull-icon">💀💀💀</span>
            </div>
          </div>
        </div>

        {/* Instrucciones */}
        <div className="level-card mb-8">
          <p className="text-yellow-100 text-center text-lg leading-relaxed">
            Encuentra los pares de ofrendas y sus significados sagrados. 
            Haz clic en las cartas para voltearlas y descubrir su contenido.
          </p>
        </div>

        {/* Área de juego principal */}
        <div className="level-card">
          {!isGameActive ? (
            /* Pantalla de inicio */
            <div className="text-center py-8">
              <div className="text-6xl mb-6">🎴</div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-6">
                ¿Listo para el desafío de memoria?
              </h3>
              
              {/* Preview de pares */}
              <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
                {MEMORY_PAIRS.map((pair) => (
                  <div key={pair.id} className="bg-yellow-400 bg-opacity-10 rounded-lg p-4 border border-yellow-400 border-opacity-30">
                    <div className="text-3xl mb-2">{pair.offering}</div>
                    <div className="text-sm text-yellow-100 opacity-80">↕️</div>
                    <div className="text-3xl mb-2">{pair.meaning}</div>
                    <div className="text-xs text-yellow-100 font-semibold">
                      {pair.meaningText}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={startGame}
                className="game-button text-xl px-8 py-4"
              >
                🎮 Iniciar Juego
              </button>
            </div>
          ) : (
            /* Área de juego activa */
            <div>
              <h3 className="text-2xl font-bold text-yellow-400 mb-8 text-center">
                Encuentra las Parejas
              </h3>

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
                  >
                    <div className="memory-card-inner">
                      {/* Parte trasera - Calavera */}
                      <div className="memory-card-back">
                        <div className="text-5xl">💀</div>
                      </div>

                      {/* Parte delantera - Contenido */}
                      <div className="memory-card-front">
                        <div className="text-4xl mb-2">{card.emoji}</div>
                        <div className="text-sm font-bold text-purple-900">
                          {card.content}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Botón de reinicio */}
              <div className="text-center">
                <button
                  onClick={startGame}
                  className="bg-gray-600 hover:bg-gray-500 text-white px-6 py-3 rounded-lg font-bold transition-colors"
                >
                  🔄 Reiniciar Juego
                </button>
              </div>
            </div>
          )}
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
        </div>
      </div>
    </div>
  );
}