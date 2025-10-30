import { useState, useRef } from 'react';

interface Petal {
  id: string;
  word: string;
  x: number;
  y: number;
  isPlaced: boolean;
}

interface Level1Props {
  onComplete: () => void;
  onShowXolo: (message: string) => void;
  onBack?: () => void;
  onNextLevel?: () => void;
}

const MEMORY_WORDS = ['risa', 'música', 'baile', 'familia', 'cocina', 'abrazo', 'voz'];

export function Level1({ onComplete, onShowXolo, onBack, onNextLevel }: Level1Props) {
  const [petals, setPetals] = useState<Petal[]>(() =>
    MEMORY_WORDS.map((word, index) => ({
      id: `petal-${index}`,
      word,
      x: 50 + (index * 80) % 400,
      y: 100 + Math.floor(index / 5) * 100,
      isPlaced: false,
    }))
  );

  const [draggedPetal, setDraggedPetal] = useState<string | null>(null);
  const [placedCount, setPlacedCount] = useState(0);
  const pathRef = useRef<HTMLDivElement>(null);

  const handleDragStart = (e: React.DragEvent, petalId: string) => {
    setDraggedPetal(petalId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    
    if (!draggedPetal) return;

    const petal = petals.find(p => p.id === draggedPetal);
    if (!petal || petal.isPlaced) return;

    // Marcar el pétalo como colocado
    setPetals(prev => prev.map(p => 
      p.id === draggedPetal 
        ? { ...p, isPlaced: true }
        : p
    ));

    const newPlacedCount = placedCount + 1;
    setPlacedCount(newPlacedCount);
    setDraggedPetal(null);

    // Mostrar mensaje del xolo
    onShowXolo(`Hermoso, ${petal.word} ilumina el sendero. ${7 - newPlacedCount} pétalos más.`);

    // Verificar si se completó el nivel
    if (newPlacedCount === 7) {
      setTimeout(() => {
        onShowXolo('¡Perfecto! Has formado el camino de recuerdos. La vela es tuya.');
        setTimeout(() => {
          onComplete();
        }, 3000);
      }, 1000);
    }
  };

  const handleTouchStart = (_e: React.TouchEvent, petalId: string) => {
    const petal = petals.find(p => p.id === petalId);
    if (!petal || petal.isPlaced) return;

    setDraggedPetal(petalId);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!draggedPetal) return;

    const touch = e.changedTouches[0];
    const element = document.elementFromPoint(touch.clientX, touch.clientY);
    
    if (element?.closest('.drop-zone')) {
      // Crear un evento simulado para handleDrop
      const fakeEvent = {
        preventDefault: () => {},
        dataTransfer: { dropEffect: 'move' }
      } as React.DragEvent;
      handleDrop(fakeEvent);
    }
    
    setDraggedPetal(null);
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
            🌼
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-20">
        {/* Header del nivel */}
        <div className="text-center mb-8 content-fade-in">
          <div className="level-icon text-6xl mb-4">🌼</div>
          <h1 className="text-3xl font-bold title-glow mb-2">
            Puente de Cempasúchil
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow">
            Arrastra los pétalos hacia el sendero para formar el camino
          </p>
        </div>

        {/* Contador de progreso */}
        <div className="text-center mb-8">
          <div className="level-card inline-block">
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🌸</span>
              <span className="text-xl font-bold text-yellow-400">
                Pétalos colocados: {placedCount}/7
              </span>
              <div className="flex space-x-1">
                {Array.from({ length: 7 }, (_, i) => (
                  <div
                    key={i}
                    className={`w-4 h-4 rounded-full ${
                      i < placedCount 
                        ? 'bg-yellow-400 shadow-lg' 
                        : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Área de juego */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pétalos disponibles */}
          <div className="level-card">
            <h3 className="text-xl font-bold text-yellow-400 mb-4 text-center">
              Pétalos de Memoria
            </h3>
            <div className="grid grid-cols-2 gap-4 min-h-300">
              {petals.filter(p => !p.isPlaced).map((petal) => (
                <div
                  key={petal.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, petal.id)}
                  onTouchStart={(e) => handleTouchStart(e, petal.id)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                  className={`
                    draggable-petal cursor-grab active:cursor-grabbing
                    bg-gradient-to-br from-orange-400 to-orange-600
                    rounded-full p-4 text-center shadow-lg
                    transform transition-all duration-300
                    hover:scale-110 hover:shadow-xl
                    ${draggedPetal === petal.id ? 'opacity-50 scale-95' : ''}
                  `}
                  style={{
                    filter: 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.5))',
                  }}
                >
                  <div className="text-2xl mb-2">🌼</div>
                  <div className="text-purple-900 font-bold text-sm uppercase tracking-wide">
                    {petal.word}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Zona del sendero */}
          <div className="level-card">
            <h3 className="text-xl font-bold text-yellow-400 mb-4 text-center">
              Sendero de Recuerdos
            </h3>
            <div
              ref={pathRef}
              className="drop-zone min-h-300 border-4 border-dashed border-yellow-400 rounded-lg p-4 relative"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              style={{
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(245, 158, 11, 0.05))',
              }}
            >
              <div className="text-center text-yellow-100 opacity-70 mt-20">
                <div className="text-4xl mb-4">✨</div>
                <p className="text-lg">
                  Arrastra aquí los pétalos para formar el camino
                </p>
              </div>

              {/* Pétalos colocados */}
              <div className="absolute inset-4 flex flex-wrap items-center justify-center gap-2">
                {petals.filter(p => p.isPlaced).map((petal, index) => (
                  <div
                    key={petal.id}
                    className="placed-petal animate-fade-in"
                    style={{
                      animationDelay: `${index * 0.2}s`,
                    }}
                  >
                    <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-full p-2 shadow-lg">
                      <div className="text-lg">🌼</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Efecto de completado */}
              {placedCount === 7 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center animate-fade-in">
                    <div className="text-6xl mb-4 animate-bounce">🕯️</div>
                    <p className="text-2xl font-bold text-yellow-400 title-glow">
                      ¡Camino Completado!
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Instrucciones para móvil */}
        <div className="mt-8 text-center">
          <div className="level-card inline-block max-w-md">
            <p className="text-yellow-100 text-sm">
              💡 <strong>Móvil:</strong> Toca y mantén presionado un pétalo, luego arrástralo al sendero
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
  );
}