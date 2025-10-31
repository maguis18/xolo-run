import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';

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
  const [bottomImages, setBottomImages] = useState<(string | null)[]>([null, null, null]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const calaveritaRef = useRef<HTMLDivElement>(null);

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
    if (!calaveritaRef.current) return;
    
    try {
      // Configuración más simple y compatible
      const canvas = await html2canvas(calaveritaRef.current, {
        backgroundColor: null,
        scale: 1,
        useCORS: true,
        allowTaint: false,
        logging: true, // Activar logging para debug

        scrollX: 0,
        scrollY: 0
      });
      
      // Convertir a blob y descargar
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = `calaverita-${memorialName.replace(/\s+/g, '-').toLowerCase()}.png`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }
      }, 'image/png');
      
    } catch (error) {
      console.error('Error al descargar la calaverita:', error);
      alert('Hubo un error al descargar la imagen. Inténtalo de nuevo.');
    }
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

  const handleDragStart = (e: React.DragEvent, imageUrl: string) => {
    e.dataTransfer.setData('text/plain', imageUrl);
  };

  const handleDrop = (e: React.DragEvent, position: number) => {
    e.preventDefault();
    const imageUrl = e.dataTransfer.getData('text/plain');
    if (imageUrl) {
      const newBottomImages = [...bottomImages];
      newBottomImages[position] = imageUrl;
      setBottomImages(newBottomImages);
    }
  };

  const removeBottomImage = (position: number) => {
    const newBottomImages = [...bottomImages];
    newBottomImages[position] = null;
    setBottomImages(newBottomImages);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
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
                  {bottomImages.filter(img => img !== null).length > 0 
                    ? `${bottomImages.filter(img => img !== null).length} imagen${bottomImages.filter(img => img !== null).length > 1 ? 'es' : ''} debajo`
                    : 'Sin imágenes debajo'}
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
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem' }}>
                      {BACKGROUND_PATTERNS.map((bg, index) => (
                        <button
                          key={index}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            console.log('Background selected:', bg.name, index);
                            setSelectedBg(index);
                          }}
                          style={{
                            height: '5rem',
                            borderRadius: '0.5rem',
                            border: selectedBg === index ? '3px solid #f59e0b' : '2px solid rgba(250, 204, 21, 0.3)',
                            cursor: 'pointer',
                            background: bg.value.includes('orange') ? 'linear-gradient(to bottom right, #fb923c, #eab308, #ea580c)' :
                                       bg.value.includes('purple') ? 'linear-gradient(to bottom right, #581c87, #7c3aed)' :
                                       bg.value.includes('pink') ? 'linear-gradient(to bottom right, #db2777, #dc2626)' :
                                       bg.value.includes('green') ? 'linear-gradient(to bottom right, #15803d, #059669)' :
                                       bg.value.includes('blue') ? 'linear-gradient(to bottom right, #1e3a8a, #4338ca)' :
                                       bg.value.includes('yellow') ? 'linear-gradient(to bottom right, #ca8a04, #f59e0b)' :
                                       'linear-gradient(to bottom right, #fb923c, #ea580c)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3rem',
                            transition: 'all 0.3s ease',
                            transform: selectedBg === index ? 'scale(1.05)' : 'scale(1)',
                            boxShadow: selectedBg === index ? '0 10px 20px rgba(245, 158, 11, 0.5)' : '0 4px 8px rgba(0, 0, 0, 0.3)',
                            pointerEvents: 'auto',
                            zIndex: 20
                          }}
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



                  {uploadedImage && (
                    <div>
                      <label className="block text-yellow-400 font-bold mb-3">Tu imagen (arrastrable):</label>
                      <div 
                        className="relative cursor-grab active:cursor-grabbing"
                        draggable
                        onDragStart={(e) => handleDragStart(e, uploadedImage)}
                      >
                        <img
                          src={uploadedImage}
                          alt="Imagen subida"
                          className="w-full h-48 object-cover rounded-lg border-2 border-yellow-400 border-opacity-50 shadow-lg"
                          style={{ pointerEvents: 'none' }}
                        />
                        <div className="absolute top-2 right-2">
                          <button
                            onClick={() => setUploadedImage(null)}
                            className="back-button rounded-full w-8 h-8 flex items-center justify-center text-xs"
                          >
                            ✕
                          </button>
                        </div>
                        <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-yellow-100 text-xs px-2 py-1 rounded">
                          📱 Arrastra abajo de la calaverita
                        </div>
                      </div>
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
                <div ref={calaveritaRef} style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  alignItems: 'center', 
                  gap: '1rem',
                  padding: '20px',
                  backgroundColor: '#1a0d2e',
                  borderRadius: '16px'
                }}>
                <div 
                  className="relative p-8 rounded-2xl border-4 border-yellow-400 overflow-hidden shadow-2xl"
                  style={{ 
                    width: '350px', 
                    aspectRatio: '3/4',
                    background: selectedBg === 0 ? '#f59e0b' : // Cempasúchil
                               selectedBg === 1 ? '#7c3aed' : // Púrpura Místico
                               selectedBg === 2 ? '#dc2626' : // Rosa Mexicano
                               selectedBg === 3 ? '#059669' : // Verde Jade
                               selectedBg === 4 ? '#4338ca' : // Azul Noche
                               selectedBg === 5 ? '#f59e0b' : // Dorado Real
                               '#f59e0b' // Default
                  }}
                >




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

              {/* Solo imágenes colocadas para la descarga */}
              {bottomImages.filter(img => img !== null).length > 0 && (
                <div className="flex justify-center">
                  <div style={{ 
                    display: 'flex', 
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                    justifyContent: 'center',
                    maxWidth: '350px'
                  }}>
                    {bottomImages.filter(img => img !== null).map((image, index) => (
                      <div key={index} style={{ position: 'relative' }}>
                        <img
                          src={image!}
                          alt={`Imagen ${index + 1} debajo de calaverita`}
                          style={{
                            width: '100px',
                            height: '100px',
                            objectFit: 'cover',
                            borderRadius: '0.5rem',
                            border: '2px solid #f59e0b'
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
                </div>
              </div>

              {/* Zona de drop para hasta 3 imágenes debajo de la calaverita - Solo para interfaz */}
              <div className="mt-4 flex justify-center">
                <div style={{ width: '350px' }}>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(3, 1fr)', 
                    gap: '0.5rem',
                    marginBottom: '0.5rem'
                  }}>
                    {bottomImages.map((image, index) => (
                      <div
                        key={index}
                        onDrop={(e) => handleDrop(e, index)}
                        onDragOver={handleDragOver}
                        style={{
                          height: '100px',
                          border: image ? '3px solid #22c55e' : '3px dashed rgba(250, 204, 21, 0.5)',
                          borderRadius: '0.75rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          background: image ? 'rgba(34, 197, 94, 0.1)' : 'rgba(0, 0, 0, 0.2)',
                          transition: 'all 0.3s ease',
                          position: 'relative',
                          cursor: image ? 'default' : 'copy'
                        }}
                        className="drop-zone"
                      >
                        {image ? (
                          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                            <img
                              src={image}
                              alt={`Imagen ${index + 1} debajo de calaverita`}
                              style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                borderRadius: '0.5rem'
                              }}
                            />
                            <button
                              onClick={() => removeBottomImage(index)}
                              style={{
                                position: 'absolute',
                                top: '4px',
                                right: '4px',
                                width: '20px',
                                height: '20px',
                                borderRadius: '50%',
                                background: '#dc2626',
                                color: 'white',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '10px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}
                            >
                              ✕
                            </button>
                          </div>
                        ) : (
                          <div style={{ textAlign: 'center', color: 'rgba(250, 204, 21, 0.7)' }}>
                            <div style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>📸</div>
                            <div style={{ fontSize: '0.625rem', fontWeight: 'bold' }}>
                              Imagen {index + 1}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div style={{ 
                    textAlign: 'center', 
                    color: 'rgba(250, 204, 21, 0.7)',
                    fontSize: '0.75rem',
                    opacity: 0.8
                  }}>
                    Arrastra hasta 3 imágenes aquí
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