import { useState } from 'react';
import { Level1 } from './components/Level1';
import { Level2 } from './components/Level2';
import { Level3 } from './components/Level3';
import { XoloDialog } from './components/XoloDialog';
import { GameHeader } from './components/GameHeader';
import { MemorialForm } from './components/MemorialForm';
import { MemorialForm2 } from './components/MemorialForm2';
import { CalaveritaEditor } from './components/CalaveritaEditor';

type GameScreen = 'welcome' | 'instructions' | 'memorial' | 'memorial2' | 'memorial3' | 'game' | 'level1' | 'level2' | 'level3' | 'calaverita';

function App() {
  const [currentScreen, setCurrentScreen] = useState<GameScreen>('welcome');
  const [lives] = useState(3);
  const [xoloMessage, setXoloMessage] = useState('');
  const [showXolo, setShowXolo] = useState(false);
  const [gameData, setGameData] = useState<{
    playerName: string;
    memorialName: string;
    keywords: [string, string, string];
  } | null>({
    playerName: 'Jugador',
    memorialName: 'Ser Querido',
    keywords: ['amor', 'recuerdo', 'eternidad']
  });
  const [gameData2, setGameData2] = useState<{
    favoriteMemory: string;
    specialPlace: string;
    importantObject: string;
  } | null>({
    favoriteMemory: 'Una sonrisa cálida',
    specialPlace: 'El jardín de casa',
    importantObject: 'Una fotografía'
  });

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeScreen onNext={() => setCurrentScreen('instructions')} />;
      
      case 'instructions':
        return <InstructionsScreen 
          onNext={() => setCurrentScreen('memorial')} 
          onBack={() => setCurrentScreen('welcome')} 
          setCurrentScreen={setCurrentScreen}
          gameData={gameData}
          gameData2={gameData2}
          onShowXolo={(message) => {
            setXoloMessage(message);
            setShowXolo(true);
          }}
        />;
      
      case 'memorial':
        return (
          <MemorialForm 
            onSubmit={(data) => {
              setGameData(data);
              setXoloMessage(`Hola ${data.playerName}, veo que honras a ${data.memorialName}. Caminemos juntos en su memoria.`);
              setShowXolo(true);
              setTimeout(() => {
                setCurrentScreen('level1');
              }, 4000);
            }}
            onBack={() => setCurrentScreen('instructions')}
          />
        );
      
      case 'level1':
        return (
          <div>
            <GameHeader lives={lives} currentLevel={1} />
            <Level1 
              onComplete={() => {
                const completionMessage = gameData 
                  ? `¡Excelente ${gameData.playerName}! Has completado el primer nivel. La vela ilumina tu camino hacia ${gameData.memorialName}.`
                  : '¡Excelente! Has completado el primer nivel. La vela ilumina tu camino.';
                setXoloMessage(completionMessage);
                setShowXolo(true);
                setTimeout(() => {
                  setCurrentScreen('memorial2');
                }, 4000);
              }}
              onShowXolo={(message) => {
                setXoloMessage(message);
                setShowXolo(true);
              }}
              onBack={() => setCurrentScreen('memorial')}
              onNextLevel={() => setCurrentScreen('memorial2')}
            />
          </div>
        );

      case 'memorial2':
        return (
          <MemorialForm2 
            onSubmit={(data) => {
              setGameData2(data);
              setXoloMessage(`Ahora comprendo mejor a ${gameData?.memorialName || 'tu ser querido'}. Su esencia vive en ${data.specialPlace} y en ${data.importantObject}.`);
              setShowXolo(true);
              setTimeout(() => {
                setCurrentScreen('level2');
              }, 4000);
            }}
            onBack={() => setCurrentScreen('level1')}
            playerName={gameData?.playerName || 'Jugador'}
            memorialName={gameData?.memorialName || 'Ser Querido'}
          />
        );

      case 'level2':
        return (
          <div>
            <GameHeader lives={lives} currentLevel={2} />
            <Level2 
              onComplete={() => {
                const completionMessage = gameData 
                  ? `¡Increíble memoria, ${gameData.playerName}! El pan de muerto alimenta el alma de ${gameData.memorialName}.`
                  : '¡Increíble memoria! El pan de muerto alimenta el alma.';
                
                setXoloMessage(completionMessage + ' ¡Has completado tu viaje! Ahora es momento de crear tu calaverita.');
                setShowXolo(true);
                setTimeout(() => {
                  setCurrentScreen('calaverita');
                }, 4000);
              }}
              onFail={() => {
                // Aquí manejarías la pérdida de vida
                setXoloMessage('No te desanimes. La memoria del corazón es más fuerte que el tiempo.');
                setShowXolo(true);
              }}
              onShowXolo={(message) => {
                setXoloMessage(message);
                setShowXolo(true);
              }}
              onBack={() => setCurrentScreen('memorial2')}
              onNextLevel={() => setCurrentScreen('level3')}
            />
          </div>
        );
      
      case 'level3':
        return (
          <div>
            <GameHeader lives={lives} currentLevel={3} />
            <Level3 
              onComplete={() => {
                const completionMessage = gameData 
                  ? `¡Increíble ${gameData.playerName}! Has cruzado el río sagrado. La flor de cempasúchil completa tu ofrenda para ${gameData.memorialName}.`
                  : '¡Increíble! Has cruzado el río sagrado. La flor de cempasúchil completa tu ofrenda.';
                
                setXoloMessage(completionMessage);
                setShowXolo(true);
                setTimeout(() => {
                  setCurrentScreen('game'); // Aquí iría la pantalla final
                }, 4000);
              }}
              onFail={() => {
                setXoloMessage('El río es traicionero, pero tu determinación es más fuerte. Inténtalo de nuevo.');
                setShowXolo(true);
              }}
              onShowXolo={(message) => {
                setXoloMessage(message);
                setShowXolo(true);
              }}
              onBack={() => setCurrentScreen('level2')}
            />
          </div>
        );

      case 'calaverita':
        return (
          <CalaveritaEditor 
            playerName={gameData?.playerName || 'Jugador'}
            memorialName={gameData?.memorialName || 'Ser Querido'}
            keywords={gameData?.keywords || ['amor', 'recuerdo', 'eternidad']}
            onBack={() => setCurrentScreen('level2')}
          />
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
function InstructionsScreen({ onNext, onBack, setCurrentScreen, gameData, gameData2, onShowXolo }: { 
  onNext: () => void; 
  onBack: () => void; 
  setCurrentScreen: (screen: GameScreen) => void;
  gameData: any;
  gameData2: any;
  onShowXolo: (message: string) => void;
}) {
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
            Tu viaje espiritual tiene dos niveles y una calaverita final
          </p>
          <div className="bg-green-600 bg-opacity-20 border border-green-400 rounded-lg p-3 mt-4">
            <p className="text-green-200 text-sm text-center">
              🧪 <strong>Modo de Prueba:</strong> Puedes acceder a cualquier nivel directamente
            </p>
          </div>
        </div>

        {/* Niveles */}
        <div className="space-y-6 mb-8">
          {/* Nivel 1 */}
          <div className="level-card">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="level-icon">🌼</div>
                <div className="flex-1">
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
              <button 
                onClick={() => setCurrentScreen('memorial')}
                className="game-button text-sm px-4 py-2 ml-4"
              >
                Iniciar Nivel
              </button>
            </div>
          </div>

          {/* Nivel 2 */}
          <div className="level-card">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="level-icon">💀</div>
                <div className="flex-1">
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
              <button 
                onClick={() => setCurrentScreen('level2')}
                className="game-button text-sm px-4 py-2 ml-4"
              >
                Iniciar Nivel
              </button>
            </div>
          </div>

          {/* Calaverita Final */}
          <div className="level-card">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="level-icon">📜</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-yellow-400 mb-2">
                    3. Tu Calaverita Literaria
                  </h3>
                  <p className="text-yellow-100 mb-2">
                    Personaliza y descarga tu homenaje poético con colores, decoraciones y tipografías.
                  </p>
                  <p className="text-sm text-yellow-100 opacity-80">
                    Recompensa: 📜 Calaverita Personalizada (Homenaje eterno)
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setCurrentScreen('calaverita')}
                className="game-button text-sm px-4 py-2 ml-4"
              >
                Ver Calaverita
              </button>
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
            <span className="text-yellow-100">Tienes 3 vidas para completar los 2 niveles</span>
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
            Recibirás una calaverita literaria personalizada que podrás decorar con colores, 
            stickers y tipografías. Podrás descargarla como imagen para compartir o imprimir.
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