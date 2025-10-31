import { useState, useRef } from 'react';

interface CalaveritaEditorProps {
  playerName: string;
  memorialName: string;
  keywords: [string, string, string];
  onBack?: () => void;
}

type TabType = 'texto' | 'imagenes';

const BACKGROUND_PATTERNS = [
  { name: 'Cempasúchil', value: 'bg-gradient-to-br from-orange-400 via-yellow-500 to-orange-600', pattern: '🌼' },
  { name: 'Púrpura Místico', value: 'bg-gradient-to-br from-purple-900 to-purple-600', pattern: '✨' },
  { name: 'Rosa Mexicano', value: 'bg-gradient-to-br from-pink-600 to-red-500', pattern: '🌹' },
  { name: 'Verde Jade', value: 'bg-gradient-to-br from-green-700 to-emerald-500', pattern: '🍃' },
  { name: 'Azul Noche', value: 'bg-gradient-to-br from-blue-900 to-indigo-700', pattern: '🌙' },
  { name: 'Dorado Real', value: 'bg-gradient-to-br from-yellow-600 to-amber-500', pattern: '⭐' }
];

const FONTS = [
  { name: 'Clásica', value: 'font-serif', preview: 'Aa' },
  { name: 'Moderna', value: 'font-sans', preview: 'Aa' },
  { name: 'Elegante', value: 'font-mono', preview: 'Aa' },
  { name: 'Decorativa', value: 'font-serif italic', preview: 'Aa' }
];

const FONT_SIZES = [
  { name: 'Pequeño', value: 'text-sm', size: 14 },
  { name: 'Normal', value: 'text-base', size: 16 },
  { name: 'Grande', value: 'text-lg', size: 18 },
  { name: 'Extra Grande', value: 'text-xl', size: 20 }
];

export function CalaveritaEditor({ playerName, memorialName, keywords, onBack }: CalaveritaEditorProps) {
  const [activeTab, setActiveTab] = useState<TabType>('texto');
  const [selectedBg, setSelectedBg] = useState(0);
  const [selectedFont, setSelectedFont] = useState(0);
  const [selectedFontSize, setSelectedFontSize] = useState(1);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Generar calaverita básica
  const generateCalaverita = () => {
    return `La calaca flaca llegó una tarde,
buscando a ${memorialName} sin que se aguarde,
en su trabajo de ${keywords[0]},
con su ${keywords[1]} notable.

La muerte le dijo con gran desparpajo:
"Ya es hora de irnos, no hagas relajo,
prepara tus cosas, tu tiempo llegó,
y aunque protestes, contigo me voy."

${memorialName} le dijo: "¡Espera un momento!
déjame acabar este experimento,
dame una hora, o tal vez dos,
y luego nos vamos, te doy mi voz."

La huesuda rió con gran algarabía:
"¡Eso me han dicho todos algún día!
Pero ahora es tu turno, ya llegó tu hora,
y al panteón iremos sin más demora."

Y así se lo llevó la Catrina elegante,
bailando un danzón como amantes,
dejando recuerdos y una gran lección,
que el ${keywords[2]} vive en el corazón.`;
  };

  const [calaverita, setCalaverita] = useState(generateCalaverita());

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrl = () => {
    if (imageUrl.trim()) {
      setUploadedImage(imageUrl);
      setImageUrl('');
    }
  };

  const downloadCalaverita = async () => {
    alert('Función de descarga en desarrollo');
  };

  const shareCalaverita = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Calaverita para ${memorialName}`,
          text: `He creado una calaverita especial para ${memorialName}:\n\n${calaverita}`,
          url: window.location.href
        });
      } catch (error) {
        console.log('Error al compartir:', error);
        copyToClipboard();
      }
    } else {
      copyToClipboard();
    }
  };

  const copyToClipboard = () => {
    const text = `Calaverita para ${memorialName}\n\n${calaverita}\n\nCon amor, ${playerName}`;
    navigator.clipboard.writeText(text).then(() => {
      alert('¡Calaverita copiada al portapapeles! 📋');
    }).catch(() => {
      alert('No se pudo copiar al portapapeles. Intenta seleccionar y copiar manualmente.');
    });
  };

  const generateNewCalaverita = () => {
    const newCalaverita = generateCalaverita();
    setCalaverita(newCalaverita);
  };

  return (
    <div className="min-h-screen p-4">
      {/* Emojis de fondo mejorados */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
          overflow: 'hidden'
        }}
      >
        {Array.from({ length: 25 }, (_, i) => {
          const emojis = ['💀', '🌼', '🕯️', '🌹', '💐', '🎉', '✨', '🌟', '🦴', '⚰️', '🍞', '😊', '🥰', '🙏'];
          const emoji = emojis[i % emojis.length];
          const size = 1.5 + Math.random() * 2; // 1.5rem a 3.5rem
          const left = Math.random() * 100;
          const top = Math.random() * 100;
          const duration = 8 + Math.random() * 12; // 8s a 20s
          const delay = Math.random() * 8;
          
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${left}%`,
                top: `${top}%`,
                fontSize: `${size}rem`,
                opacity: 0.6 + Math.random() * 0.4, // 0.6 a 1.0
                animation: `float ${duration}s ease-in-out infinite`,
                animationDelay: `${delay}s`,
                filter: 'drop-shadow(0 0 10px rgba(245, 158, 11, 0.5))',
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            >
              {emoji}
            </div>
          );
        })}
      </div>

      <div className="max-w-6xl mx-auto py-8 relative z-20 content-fade-in">
        {/* Header del nivel */}
        <div className="text-center mb-8">
          <div className="level-icon text-6xl mb-4">📜</div>
          <h1 className="text-3xl font-bold title-glow mb-2">
            Tu Calaverita Literaria
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow">
            Personaliza tu homenaje a {memorialName}
          </p>
        </div>

        {/* Barra de progreso/información */}
        <div className="level-card mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">📝</span>
                <span className="text-lg font-bold text-yellow-400">
                  Editor Activo
                </span>
              </div>
              <div className="w-px h-6 bg-yellow-400 opacity-30"></div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl">🎨</span>
                <span className="text-lg font-bold text-yellow-400">
                  {uploadedImage ? 'Con imagen' : 'Sin imagen'}
                </span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-yellow-100 text-sm">Para:</span>
              <span className="text-yellow-400 font-bold">{memorialName}</span>
            </div>
          </div>
        </div>



        {/* Pestañas principales - VERSIÓN FORZADA */}
        <div className="flex justify-center mb-8" style={{ position: 'relative', zIndex: 100 }}>
          <div style={{ 
            background: 'rgba(76, 29, 149, 0.8)', 
            border: '2px solid #f59e0b', 
            borderRadius: '1rem', 
            padding: '0.5rem', 
            display: 'flex', 
            gap: '0.5rem' 
          }}>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Texto tab clicked');
                setActiveTab('texto');
              }}
              style={{
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 'bold',
                background: activeTab === 'texto' ? '#f59e0b' : '#6b7280',
                color: activeTab === 'texto' ? '#1a0d2e' : '#fef3c7',
                pointerEvents: 'auto',
                zIndex: 101
              }}
            >
              📝 Texto
            </button>
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Imagenes tab clicked');
                setActiveTab('imagenes');
              }}
              style={{
                padding: '1rem 2rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 'bold',
                background: activeTab === 'imagenes' ? '#f59e0b' : '#6b7280',
                color: activeTab === 'imagenes' ? '#1a0d2e' : '#fef3c7',
                pointerEvents: 'auto',
                zIndex: 101
              }}
            >
              🖼️ Imágenes
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Panel de herramientas */}
          <div style={{ position: 'relative', zIndex: 30 }}>
            <div className="level-card h-full" style={{ position: 'relative', zIndex: 40 }}>
              <h3 className="text-2xl font-bold text-yellow-400 mb-6 text-center">
                {activeTab === 'texto' && '📝 Personalizar Texto'}
                {activeTab === 'imagenes' && '🖼️ Subir Imágenes'}
              </h3>

              {activeTab === 'texto' && (
                <div className="space-y-6">
                  {/* Editor de texto */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-yellow-400 font-bold">Tu Calaverita:</label>
                      <button
                        onClick={generateNewCalaverita}
                        className="game-button px-4 py-2 text-sm"
                      >
                        🎲 Generar Nueva
                      </button>
                    </div>
                    <textarea
                      value={calaverita}
                      onChange={(e) => {
                        console.log('Textarea changed:', e.target.value);
                        setCalaverita(e.target.value);
                      }}
                      onFocus={() => console.log('Textarea focused')}
                      onBlur={() => console.log('Textarea blurred')}
                      onClick={() => console.log('Textarea clicked')}
                      style={{
                        width: '100%',
                        height: '600px',
                        padding: '1.5rem',
                        background: 'rgba(0, 0, 0, 0.5)',
                        border: '3px solid #f59e0b',
                        borderRadius: '0.75rem',
                        color: '#fef3c7',
                        resize: 'none',
                        outline: 'none',
                        fontSize: '1.125rem',
                        lineHeight: '1.625',
                        fontFamily: 'Georgia, serif',
                        pointerEvents: 'auto',
                        zIndex: 50,
                        position: 'relative',
                        cursor: 'text',
                        userSelect: 'text',
                        WebkitUserSelect: 'text',
                        MozUserSelect: 'text',
                        msUserSelect: 'text'
                      }}
                      placeholder="Escribe tu calaverita aquí..."
                      spellCheck={false}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="off"
                    />
                    <div className="flex justify-between items-center mt-2 text-sm text-yellow-200 opacity-70">
                      <span>{calaverita.length} caracteres</span>
                      <span>{calaverita.split('\n').length} líneas</span>
                    </div>
                  </div>

                  {/* Tipografía */}
                  <div>
                    <label className="block text-yellow-400 font-bold mb-3">Estilo de Letra:</label>
                    <div className="grid grid-cols-2 gap-3">
                      {FONTS.map((font, index) => (
                        <button
                          key={index}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log('Font selected:', font.name, index);
                            setSelectedFont(index);
                          }}
                          style={{
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            border: 'none',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            background: selectedFont === index ? '#f59e0b' : '#6b7280',
                            color: selectedFont === index ? '#1a0d2e' : '#fef3c7',
                            pointerEvents: 'auto',
                            zIndex: 20,
                            transition: 'all 0.3s ease',
                            fontFamily: font.value.includes('serif') ? 'Georgia, serif' : 
                                       font.value.includes('sans') ? 'Arial, sans-serif' :
                                       font.value.includes('mono') ? 'Courier, monospace' : 'Georgia, serif'
                          }}
                        >
                          <span style={{ fontSize: '1.25rem', display: 'block', marginBottom: '0.25rem' }}>
                            {font.preview}
                          </span>
                          <span style={{ fontSize: '0.75rem' }}>{font.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tamaño */}
                  <div>
                    <label className="block text-yellow-400 font-bold mb-3">Tamaño del Texto:</label>
                    <div className="flex items-center justify-center space-x-4">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          console.log('Font size decreased');
                          setSelectedFontSize(Math.max(0, selectedFontSize - 1));
                        }}
                        style={{
                          width: '3.5rem',
                          height: '3.5rem',
                          borderRadius: '50%',
                          border: 'none',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '1.25rem',
                          background: 'linear-gradient(135deg, #f59e0b, #d97706, #ea580c)',
                          color: '#1a0d2e',
                          pointerEvents: 'auto',
                          zIndex: 20
                        }}
                      >
                        A-
                      </button>
                      <div style={{
                        padding: '1rem 2rem',
                        background: 'rgba(0, 0, 0, 0.3)',
                        border: '2px solid rgba(250, 204, 21, 0.5)',
                        borderRadius: '0.5rem',
                        boxShadow: 'inset 0 2px 4px rgba(0, 0, 0, 0.3)'
                      }}>
                        <span style={{ color: '#fef3c7', fontWeight: 'bold', fontSize: '1.125rem' }}>
                          {FONT_SIZES[selectedFontSize]?.name || 'Normal'}
                        </span>
                      </div>
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          console.log('Font size increased');
                          setSelectedFontSize(Math.min(FONT_SIZES.length - 1, selectedFontSize + 1));
                        }}
                        style={{
                          width: '3.5rem',
                          height: '3.5rem',
                          borderRadius: '50%',
                          border: 'none',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '1.25rem',
                          background: 'linear-gradient(135deg, #f59e0b, #d97706, #ea580c)',
                          color: '#1a0d2e',
                          pointerEvents: 'auto',
                          zIndex: 20
                        }}
                      >
                        A+
                      </button>
                    </div>
                  </div>

                  {/* Fondos */}
                  <div>
                    <label className="block text-yellow-400 font-bold mb-3">Fondo de la Calaverita:</label>
                    <div className="grid grid-cols-3 gap-3">
                      {BACKGROUND_PATTERNS.map((bg, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedBg(index)}
                          className={`h-20 rounded-lg border-2 transition-all ${bg.value} ${
                            selectedBg === index ? 'border-yellow-400 scale-105 shadow-lg' : 'border-yellow-400 border-opacity-30'
                          } flex items-center justify-center text-3xl hover:scale-105`}
                          title={bg.name}
                        >
                          {bg.pattern}
                        </button>
                      ))}
                    </div>
                  </div>


                </div>
              )}

              {activeTab === 'imagenes' && (
                <div className="space-y-6">
                  <div className="text-center">
                    <p className="text-yellow-100 opacity-80 mb-2">
                      Agrega una imagen de fondo a tu calaverita
                    </p>
                    <p className="text-yellow-200 opacity-70 text-sm mb-4">
                      💡 La imagen aparecerá como fondo sutil detrás del texto
                    </p>
                    {uploadedImage && (
                      <div className="bg-green-600 bg-opacity-20 border border-green-400 rounded-lg p-3 mb-4">
                        <span className="text-green-200 text-sm">✅ Imagen cargada correctamente</span>
                        <button
                          onClick={() => setUploadedImage(null)}
                          className="back-button ml-3 px-3 py-1 text-xs"
                        >
                          Quitar imagen
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Subir desde dispositivo */}
                  <div>
                    <label className="block text-yellow-400 font-bold mb-3">Subir desde tu dispositivo:</label>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleImageUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className="game-button w-full p-8 border-2 border-dashed border-yellow-400 border-opacity-50 rounded-lg"
                    >
                      <div className="text-5xl mb-3">📁</div>
                      <div className="font-bold text-lg">Elegir archivo de imagen</div>
                      <div className="text-sm opacity-70 mt-2">JPG, PNG, GIF • Máximo 5MB</div>
                    </button>
                  </div>

                  {/* URL de imagen */}
                  <div>
                    <label className="block text-yellow-400 font-bold mb-3">O ingresa una URL:</label>
                    <div className="flex space-x-3">
                      <input
                        type="url"
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        placeholder="https://ejemplo.com/imagen.jpg"
                        className="flex-1 p-4 bg-black bg-opacity-30 border-2 border-yellow-400 border-opacity-30 rounded-lg text-yellow-100 focus:border-yellow-400 focus:outline-none"
                        onKeyPress={(e) => e.key === 'Enter' && handleImageUrl()}
                      />
                      <button
                        onClick={handleImageUrl}
                        className="game-button px-6 py-4"
                        disabled={!imageUrl.trim()}
                      >
                        ➕
                      </button>
                    </div>
                    <p className="text-xs text-yellow-200 opacity-60 mt-2">
                      💡 Presiona Enter o haz clic en ➕ para cargar la imagen
                    </p>
                  </div>

                  {/* Imágenes sugeridas */}
                  <div>
                    <label className="block text-yellow-400 font-bold mb-3">Imágenes sugeridas:</label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { name: 'Cempasúchil', url: 'https://images.unsplash.com/photo-1541963463532-d68292c34d19?w=400' },
                        { name: 'Altar', url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400' },
                        { name: 'Calaveras', url: 'https://images.unsplash.com/photo-1509909756405-be0199881695?w=400' },
                        { name: 'Velas', url: 'https://images.unsplash.com/photo-1447875569765-2b3db822bec9?w=400' }
                      ].map((img, index) => (
                        <button
                          key={index}
                          onClick={() => setUploadedImage(img.url)}
                          className="game-button p-4 text-center"
                        >
                          <div className="text-2xl mb-1">🖼️</div>
                          <div className="text-sm font-bold">{img.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {uploadedImage && (
                    <div>
                      <label className="block text-yellow-400 font-bold mb-3">Vista previa de la imagen:</label>
                      <div className="relative">
                        <img
                          src={uploadedImage}
                          alt="Imagen subida"
                          className="w-full h-48 object-cover rounded-lg border-2 border-yellow-400 border-opacity-50 shadow-lg"
                        />
                        <div className="absolute inset-0 bg-black bg-opacity-20 rounded-lg flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => setUploadedImage(null)}
                            className="back-button rounded-full w-12 h-12 flex items-center justify-center"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-yellow-200 opacity-70 mt-2 text-center">
                        La imagen aparecerá como fondo sutil en tu calaverita
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Vista previa */}
          <div>
            <div className="level-card h-full">
              <h3 className="text-2xl font-bold text-yellow-400 mb-6 text-center">
                Vista Previa
              </h3>
              
              {/* Área de la calaverita */}
              <div className="flex justify-center">
                <div 
                  className={`relative p-8 rounded-2xl border-4 border-yellow-400 ${BACKGROUND_PATTERNS[selectedBg].value} overflow-hidden shadow-2xl`}
                  style={{ width: '350px', aspectRatio: '3/4' }}
                >
                  {/* Imagen de fondo si existe */}
                  {uploadedImage && (
                    <div className="absolute inset-0 opacity-20">
                      <img
                        src={uploadedImage}
                        alt="Fondo"
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                  )}



                  {/* Título */}
                  <div className="text-center mb-6 relative z-10">
                    <h2 
                      className="text-2xl font-bold text-yellow-100 drop-shadow-lg"
                      style={{
                        fontFamily: FONTS[selectedFont].value.includes('serif') ? 'Georgia, serif' : 
                                   FONTS[selectedFont].value.includes('sans') ? 'Arial, sans-serif' :
                                   FONTS[selectedFont].value.includes('mono') ? 'Courier, monospace' : 'Georgia, serif',
                        fontStyle: FONTS[selectedFont].value.includes('italic') ? 'italic' : 'normal'
                      }}
                    >
                      Calaverita para {memorialName}
                    </h2>
                    <div className="w-16 h-1 bg-yellow-400 mx-auto mt-3 rounded shadow-lg"></div>
                  </div>

                  {/* Texto de la calaverita */}
                  <div 
                    className="text-yellow-100 leading-relaxed relative z-10"
                    style={{
                      fontFamily: FONTS[selectedFont].value.includes('serif') ? 'Georgia, serif' : 
                                 FONTS[selectedFont].value.includes('sans') ? 'Arial, sans-serif' :
                                 FONTS[selectedFont].value.includes('mono') ? 'Courier, monospace' : 'Georgia, serif',
                      fontSize: `${FONT_SIZES[selectedFontSize].size}px`,
                      fontStyle: FONTS[selectedFont].value.includes('italic') ? 'italic' : 'normal'
                    }}
                  >
                    {calaverita.split('\n\n').map((verse, index) => (
                      <div key={index} className="mb-4">
                        {verse.split('\n').map((line, lineIndex) => (
                          <div key={lineIndex} className="text-center drop-shadow-md">
                            {line}
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>

                  {/* Firma */}
                  <div className="absolute bottom-6 right-6 z-10">
                    <p 
                      className="text-sm text-yellow-200 opacity-90 drop-shadow-md italic"
                      style={{
                        fontFamily: FONTS[selectedFont].value.includes('serif') ? 'Georgia, serif' : 
                                   FONTS[selectedFont].value.includes('sans') ? 'Arial, sans-serif' :
                                   FONTS[selectedFont].value.includes('mono') ? 'Courier, monospace' : 'Georgia, serif'
                      }}
                    >
                      Con amor, {playerName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Instrucciones */}
              <div className="mt-6 text-center">
                <p className="text-yellow-100 text-sm opacity-80">
                  💡 Personaliza tu calaverita con texto e imágenes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Botones de acción */}
        <div className="mt-8">
          <div className="level-card">
            <h3 className="text-xl font-bold text-yellow-400 mb-6 text-center">
              🎉 ¡Tu Calaverita está Lista!
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <button
                onClick={downloadCalaverita}
                className="game-button px-6 py-4 text-lg flex items-center justify-center space-x-2"
              >
                <span>📸</span>
                <span>Descargar PNG</span>
              </button>
              <button
                onClick={shareCalaverita}
                className="game-button px-6 py-4 text-lg flex items-center justify-center space-x-2"
              >
                <span>📤</span>
                <span>Compartir</span>
              </button>
              <button
                onClick={copyToClipboard}
                className="game-button px-6 py-4 text-lg flex items-center justify-center space-x-2"
              >
                <span>📋</span>
                <span>Copiar Texto</span>
              </button>
            </div>

            <div className="text-center">
              <p className="text-yellow-100 text-sm opacity-80 mb-4">
                Tu homenaje a {memorialName} está completo. Compártelo con amor.
              </p>
              {onBack && (
                <button
                  onClick={onBack}
                  className="back-button px-8 py-3"
                >
                  ← Volver al Juego
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}