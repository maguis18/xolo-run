import { useState } from 'react';
import { Level1 } from './components/Level1';
import { XoloDialog } from './components/XoloDialog';
import { GameHeader } from './components/GameHeader';

type GameScreen = 'welcome' | 'instructions' | 'memorial' | 'game' | 'level1';

function App() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('welcome');
  const [lives] = useState(3);
  const [xoloMessage, setXoloMessage] = useState('');
  const [showXolo, setShowXolo] = useState(false);

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onNext={() => setCurrentScreen('instructions')} />;
      
      case 'instructions':
        return <InstructionsScreen onNext={() => setCurrentScreen('memorial')} onBack={() => setCurrentScreen('welcome')} />;
      
      case 'memorial':
        return <MemorialScreen onBack={() => setCurrentScreen('instructions')} setCurrentScreen={setCurrentScreen} />;
      
      case 'level1':
        return (
          <div>
            <GameHeader lives={lives} currentLevel={1} />
            <Level1 
              onComplete={() => {
                setXoloMessage('¡Excelente! Has completado el primer nivel. La vela ilumina tu camino.');
                setShowXolo(true);
                setTimeout(() => {
                  setCurrentScreen('memorial');
                }, 4000);
              }}
              onShowXolo={(message) => {
                setXoloMessage(message);
                setShowXolo(true);
              }}
            />
          </div>
        );
      
      case 'game':
        return <GameScreen onBack={() => setCurrentScreen('memorial')} />;
      
      default:
        return <WelcomeScreen onNext={() => setCurrentScreen('instructions')} />;
    }
  };

  const handleXoloComplete = () => {
    setShowXolo(false);
  };

  return (
    <div className="App">
      {renderCurrentScreen()}
      
      <XoloDialog
        message={xoloMessage}
        isVisible={showXolo}
        onComplete={handleXoloComplete}
      />
    </div>
  );
}

// Pantalla de Bienvenida
function WelcomeScreen({ onNext }: { onNext: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Pétalos flotantes de fondo */}
      <div className="floating-petals">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="petal"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 6}s`
            }}
          >
            🌼
          </div>
        ))}
      </div>

      <div className="relative z-20 text-center max-w-md content-fade-in">
        {/* Logo y título */}
        <div className="mb-8">
          <div className="xolo-character mb-4">🐕</div>
          <h1 className="text-5xl font-bold title-glow mb-2 font-serif">
            Xolo Run
          </h1>
          <p className="text-xl subtitle-glow font-serif">
            Recorridos de Recuerdo
          </p>
        </div>

        {/* Descripción */}
        <div className="xolo-dialog mb-8">
          <p className="text-yellow-100 text-lg leading-relaxed font-serif">
            Hola, viajero. Soy tu guía en este camino de recuerdos. 
            Juntos honraremos a quien vive en tu corazón.
          </p>
        </div>

        {/* Botón de inicio */}
        <button 
          onClick={onNext}
          className="game-button text-lg px-8 py-4"
        >
          Comenzar el Viaje
        </button>

        {/* Créditos */}
        <p className="text-yellow-100 text-sm mt-6 opacity-70 subtitle-glow">
          Un juego del Día de Muertos
        </p>
      </div>
    </div>
  );
}

// Pantalla de Instrucciones
function InstructionsScreen({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="min-h-screen p-4">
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
            🌼
          </div>
        ))}
      </div>

      <div className="max-w-2xl mx-auto py-8 relative z-20 content-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="xolo-character text-6xl mb-4">🐕</div>
          <h1 className="text-3xl font-bold title-glow mb-2">
            Cómo Jugar
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow">
            Tu viaje espiritual tiene tres etapas
          </p>
        </div>

        {/* Niveles */}
        <div className="space-y-6 mb-8">
          {/* Nivel 1 */}
          <div className="level-card">
            <div className="flex items-start space-x-4">
              <div className="level-icon">🌼</div>
              <div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">
                  1. Puente de Cempasúchil
                </h3>
                <p className="text-yellow-100 mb-2">
                  Arrastra 7 pétalos de memoria hacia el sendero para formar el camino.
                </p>
                <p className="text-sm text-yellow-100 opacity-80">
                  Recompensa: 🕯️ Vela (Luz que guía)
                </p>
              </div>
            </div>
          </div>

          {/* Nivel 2 */}
          <div className="level-card">
            <div className="flex items-start space-x-4">
              <div className="level-icon">💀</div>
              <div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">
                  2. Memoria en Calacas
                </h3>
                <p className="text-yellow-100 mb-2">
                  Encuentra 3 pares de cartas (ofrenda ↔ significado) en 30 segundos.
                </p>
                <p className="text-sm text-yellow-100 opacity-80">
                  Recompensa: 🍞 Pan de Muerto (Alimento del alma)
                </p>
              </div>
            </div>
          </div>

          {/* Nivel 3 */}
          <div className="level-card">
            <div className="flex items-start space-x-4">
              <div className="level-icon">🌊</div>
              <div>
                <h3 className="text-xl font-bold text-yellow-400 mb-2">
                  3. Itzcuintlán (Cruzar el Río)
                </h3>
                <p className="text-yellow-100 mb-2">
                  Haz clic en el momento exacto para saltar 5 piedras consecutivas.
                </p>
                <p className="text-sm text-yellow-100 opacity-80">
                  Recompensa: 🌼 Flor de Cempasúchil (Camino a casa)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sistema de vidas */}
        <div className="level-card mb-8">
          <h3 className="text-xl font-bold text-yellow-400 mb-2">
            Sistema de Vidas
          </h3>
          <div className="lives-display flex items-center space-x-2 mb-2">
            <span className="skull-icon">💀💀💀</span>
            <span className="text-yellow-100">Tienes 3 vidas para completar todo el viaje</span>
          </div>
          <p className="text-sm text-yellow-100 opacity-80">
            Si pierdes todas las vidas, podrás intentar de nuevo con un mensaje alentador del xolo.
          </p>
        </div>

        {/* Final */}
        <div className="level-card mb-8">
          <h3 className="text-xl font-bold text-yellow-400 mb-2">
            Al Completar el Viaje
          </h3>
          <p className="text-yellow-100">
            Recibirás una calaverita literaria personalizada en honor a tu ser querido, 
            creada con las palabras que compartiste.
          </p>
        </div>

        {/* Botones */}
        <div className="flex space-x-4 justify-center">
          <button 
            onClick={onBack}
            className="back-button"
          >
            Volver
          </button>
          <button 
            onClick={onNext}
            className="game-button"
          >
            Entendido, Continuar
          </button>
        </div>
      </div>
    </div>
  );
}

// Pantalla Memorial (simplificada)
function MemorialScreen({ onBack, setCurrentScreen }: { onBack: () => void; setCurrentScreen: (screen: GameScreen) => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="floating-petals">
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={i}
            className="petal"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${10 + Math.random() * 4}s`
            }}
          >
            🌼
          </div>
        ))}
      </div>

      <div className="text-center relative z-20 content-fade-in">
        <div className="xolo-character text-6xl mb-4">🐕</div>
        <h1 className="text-3xl font-bold title-glow mb-4">
          Formulario Memorial
        </h1>
        <div className="xolo-dialog mb-8 max-w-md">
          <p className="text-yellow-100 text-lg leading-relaxed">
            En construcción - aquí irá el formulario para honrar a tu ser querido
          </p>
        </div>
        
        <div className="space-x-4">
          <button 
            onClick={onBack}
            className="back-button"
          >
            Volver
          </button>
          <button 
            onClick={() => setCurrentScreen('level1')}
            className="game-button"
          >
            Ir al Nivel 1
          </button>
        </div>
      </div>
    </div>
  );
}

// Pantalla de Juego (placeholder)
function GameScreen({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="floating-petals">
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className="petal"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 6}s`
            }}
          >
            🌼
          </div>
        ))}
      </div>

      <div className="text-center relative z-20 content-fade-in">
        <div className="xolo-character text-6xl mb-4">🐕</div>
        <h1 className="text-3xl font-bold title-glow mb-4">
          Niveles del Juego
        </h1>
        <div className="xolo-dialog mb-8 max-w-md">
          <p className="text-yellow-100 text-lg leading-relaxed">
            En construcción - aquí irán los 3 niveles del juego
          </p>
        </div>
        
        <button 
          onClick={onBack}
          className="game-button"
        >
          Volver al Formulario
        </button>
      </div>
    </div>
  );
}

export default App;