import { useState } from 'react';

interface CalaveritaEditorProps {
  playerName: string;
  memorialName: string;
  keywords: [string, string, string];
  onBack?: () => void;
}

const BACKGROUND_COLORS = [
  { name: 'Púrpura Místico', value: 'bg-gradient-to-br from-purple-900 to-purple-700' },
  { name: 'Naranja Cempasúchil', value: 'bg-gradient-to-br from-orange-600 to-yellow-500' },
  { name: 'Dorado Sagrado', value: 'bg-gradient-to-br from-yellow-600 to-orange-400' },
  { name: 'Rosa Mexicano', value: 'bg-gradient-to-br from-pink-600 to-red-500' },
  { name: 'Verde Jade', value: 'bg-gradient-to-br from-green-700 to-emerald-600' },
  { name: 'Azul Noche', value: 'bg-gradient-to-br from-blue-900 to-indigo-800' }
];

const STICKERS = [
  '💀', '🌼', '🕯️', '🍞', '🦴', '⚰️', '👻', '🌙', '⭐', '🌹', 
  '🎭', '🎪', '🎨', '🎵', '💐', '🌺', '🌻', '🌷', '🥀', '🌿'
];

const FONTS = [
  { name: 'Clásica', value: 'font-serif' },
  { name: 'Moderna', value: 'font-sans' },
  { name: 'Elegante', value: 'font-mono' },
  { name: 'Decorativa', value: 'font-serif italic' }
];

export function CalaveritaEditor({ playerName, memorialName, keywords, onBack }: CalaveritaEditorProps) {
  const [selectedBg, setSelectedBg] = useState(0);
  const [selectedFont, setSelectedFont] = useState(0);
  const [stickers, setStickers] = useState<Array<{id: number, emoji: string, x: number, y: number}>>([]);
  const [nextStickerId, setNextStickerId] = useState(1);

  // Generar calaverita básica (aquí se podría integrar con Kiro)
  const generateCalaverita = () => {
    return `Aquí yace ${memorialName} querido,
que en vida fue muy querido,
con ${keywords[0]}, ${keywords[1]} y ${keywords[2]},
su alma nunca se ha ido.

La muerte vino a buscarlo,
pero él no quiso marcharse,
pues ${playerName} lo recuerda,
y eso lo hace quedarse.

En el altar de los muertos,
su foto está colocada,
con flores de cempasúchil,
su memoria es celebrada.

Que descanse en paz eterna,
en el reino del más allá,
pero en nuestros corazones,
por siempre vivirá.`;
  };

  const [calaverita] = useState(generateCalaverita());

  const addSticker = (emoji: string) => {
    const newSticker = {
      id: nextStickerId,
      emoji,
      x: Math.random() * 300 + 50, // Posición aleatoria dentro del área
      y: Math.random() * 200 + 50
    };
    setStickers([...stickers, newSticker]);
    setNextStickerId(nextStickerId + 1);
  };

  const removeSticker = (id: number) => {
    setStickers(stickers.filter(s => s.id !== id));
  };

  const downloadCalaverita = () => {
    // Aquí se implementaría la funcionalidad de descarga
    // Por ahora, solo mostramos un alert
    alert('¡Funcionalidad de descarga próximamente! 📸');
  };

  return (
    <div className="min-h-screen p-4">
      {/* Pétalos de fondo */}
      <div className="floating-petals">
        {Array.from({ length: 15 }, (_, i) => (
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

      <div className="max-w-6xl mx-auto py-8 relative z-20 content-fade-in">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="level-icon text-6xl mb-4">📜</div>
          <h1 className="text-3xl font-bold title-glow mb-2">
            Tu Calaverita Literaria
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow">
            Personaliza y descarga tu homenaje a {memorialName}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Panel de herramientas */}
          <div className="lg:col-span-1 space-y-6">
            {/* Colores de fondo */}
            <div className="level-card">
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <span className="mr-2">🎨</span>
                Fondo
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {BACKGROUND_COLORS.map((bg, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedBg(index)}
                    className={`h-12 rounded-lg border-2 transition-all ${bg.value} ${
                      selectedBg === index ? 'border-yellow-400 scale-105' : 'border-gray-600'
                    }`}
                    title={bg.name}
                  />
                ))}
              </div>
            </div>

            {/* Fuentes */}
            <div className="level-card">
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <span className="mr-2">✍️</span>
                Tipografía
              </h3>
              <div className="space-y-2">
                {FONTS.map((font, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedFont(index)}
                    className={`w-full p-3 rounded-lg border-2 transition-all ${font.value} ${
                      selectedFont === index 
                        ? 'border-yellow-400 bg-yellow-400 bg-opacity-20' 
                        : 'border-gray-600 bg-gray-800 bg-opacity-50'
                    }`}
                  >
                    <span className="text-yellow-100">{font.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stickers */}
            <div className="level-card">
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <span className="mr-2">🌟</span>
                Decoraciones
              </h3>
              <div className="grid grid-cols-5 gap-2 mb-4">
                {STICKERS.map((sticker, index) => (
                  <button
                    key={index}
                    onClick={() => addSticker(sticker)}
                    className="text-2xl p-2 rounded-lg bg-gray-800 bg-opacity-50 hover:bg-yellow-400 hover:bg-opacity-20 transition-all hover:scale-110"
                  >
                    {sticker}
                  </button>
                ))}
              </div>
              <p className="text-xs text-yellow-100 opacity-70">
                Haz clic en una decoración para agregarla
              </p>
            </div>

            {/* Acciones */}
            <div className="level-card">
              <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center">
                <span className="mr-2">💾</span>
                Acciones
              </h3>
              <div className="space-y-3">
                <button
                  onClick={downloadCalaverita}
                  className="w-full game-button py-3"
                >
                  📸 Descargar Calaverita
                </button>
                <button
                  onClick={() => setStickers([])}
                  className="w-full bg-gray-600 hover:bg-gray-500 text-white py-3 px-4 rounded-lg font-bold transition-colors"
                >
                  🗑️ Limpiar Decoraciones
                </button>
              </div>
            </div>
          </div>

          {/* Vista previa de la calaverita */}
          <div className="lg:col-span-2">
            <div className="level-card">
              <h3 className="text-xl font-bold text-yellow-400 mb-6 text-center">
                Vista Previa
              </h3>
              
              {/* Área de la calaverita */}
              <div className="relative mx-auto max-w-lg">
                <div 
                  className={`relative p-8 rounded-2xl border-4 border-yellow-400 ${BACKGROUND_COLORS[selectedBg].value} min-h-96 overflow-hidden`}
                  style={{ aspectRatio: '3/4' }}
                >
                  {/* Stickers */}
                  {stickers.map((sticker) => (
                    <div
                      key={sticker.id}
                      className="absolute cursor-pointer hover:scale-110 transition-transform"
                      style={{ left: sticker.x, top: sticker.y }}
                      onClick={() => removeSticker(sticker.id)}
                      title="Haz clic para eliminar"
                    >
                      <span className="text-2xl drop-shadow-lg">{sticker.emoji}</span>
                    </div>
                  ))}

                  {/* Título */}
                  <div className="text-center mb-6">
                    <h2 className={`text-2xl font-bold text-yellow-100 ${FONTS[selectedFont].value}`}>
                      Calaverita para {memorialName}
                    </h2>
                    <div className="w-16 h-1 bg-yellow-400 mx-auto mt-2 rounded"></div>
                  </div>

                  {/* Texto de la calaverita */}
                  <div className={`text-yellow-100 leading-relaxed ${FONTS[selectedFont].value}`}>
                    {calaverita.split('\n\n').map((verse, index) => (
                      <div key={index} className="mb-4">
                        {verse.split('\n').map((line, lineIndex) => (
                          <div key={lineIndex} className="text-center">
                            {line}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Firma */}
                  <div className="absolute bottom-4 right-4">
                    <p className={`text-sm text-yellow-200 opacity-80 ${FONTS[selectedFont].value}`}>
                      Con amor, {playerName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Instrucciones */}
              <div className="mt-6 text-center">
                <p className="text-yellow-100 text-sm opacity-80">
                  Personaliza tu calaverita usando las herramientas de la izquierda.
                  Haz clic en las decoraciones para eliminarlas.
                </p>
              </div>
            </div>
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
        </div>
      </div>
    </div>
  );
}