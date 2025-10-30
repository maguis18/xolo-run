import { useState } from 'react';

interface MemorialFormProps {
  onSubmit: (data: { playerName: string; memorialName: string; keywords: [string, string, string] }) => void;
  onBack: () => void;
}

export function MemorialForm({ onSubmit, onBack }: MemorialFormProps) {
  const [playerName, setPlayerName] = useState('');
  const [memorialName, setMemorialName] = useState('');
  const [keywords, setKeywords] = useState<[string, string, string]>(['', '', '']);
  const [errors, setErrors] = useState<string[]>([]);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleKeywordChange = (index: number, value: string) => {
    const newKeywords = [...keywords] as [string, string, string];
    newKeywords[index] = value;
    setKeywords(newKeywords);
  };

  const validateForm = () => {
    const newErrors: string[] = [];
    
    if (!playerName.trim()) {
      newErrors.push('Tu nombre es requerido');
    }
    
    if (!memorialName.trim()) {
      newErrors.push('El nombre de tu ser querido es requerido');
    }
    
    keywords.forEach((keyword, index) => {
      if (!keyword.trim()) {
        newErrors.push(`La palabra ${index + 1} es requerida`);
      }
    });
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({
        playerName: playerName.trim(),
        memorialName: memorialName.trim(),
        keywords: keywords.map(k => k.trim()) as [string, string, string]
      });
    }
  };

  const keywordSuggestions = [
    ['risa', 'sonrisa', 'alegría', 'humor', 'carcajada'],
    ['música', 'canción', 'baile', 'melodía', 'ritmo'],
    ['abrazo', 'cariño', 'amor', 'ternura', 'calor'],
    ['cocina', 'comida', 'sabor', 'receta', 'mesa'],
    ['familia', 'hogar', 'casa', 'unión', 'tradición'],
    ['voz', 'palabras', 'consejo', 'historia', 'cuento'],
    ['fuerza', 'valor', 'coraje', 'ejemplo', 'inspiración']
  ];

  const getRandomSuggestions = (currentIndex: number) => {
    const allSuggestions = keywordSuggestions.flat();
    const usedWords = keywords.filter((k, i) => i !== currentIndex && k.trim() !== '');
    const availableSuggestions = allSuggestions.filter(s => !usedWords.includes(s));
    
    return availableSuggestions
      .sort(() => Math.random() - 0.5)
      .slice(0, 4);
  };

  const getCompletionPercentage = () => {
    let completed = 0;
    if (playerName.trim()) completed++;
    if (memorialName.trim()) completed++;
    keywords.forEach(k => { if (k.trim()) completed++; });
    return Math.round((completed / 5) * 100);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Pétalos flotantes de fondo */}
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

      <div className="relative z-20 w-full max-w-3xl content-fade-in">
        {/* Header con progreso */}
        <div className="text-center mb-8">
          <div className="xolo-character text-6xl mb-4">🐕</div>
          <h1 className="text-4xl font-bold title-glow mb-2">
            Honremos a tu Ser Querido
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow mb-4">
            Comparte conmigo los recuerdos que guardas en tu corazón
          </p>
          
          {/* Barra de progreso */}
          <div className="max-w-md mx-auto">
            <div className="memorial-progress-bar">
              <div 
                className="memorial-progress-fill"
                style={{ width: `${getCompletionPercentage()}%` }}
              />
            </div>
            <p className="text-yellow-100 text-sm mt-2 opacity-80">
              Progreso: {getCompletionPercentage()}% completado
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Sección 1: Tu información */}
          <div className="memorial-card">
            <div className="memorial-card-header">
              <div className="text-3xl mr-3">👤</div>
              <h2 className="text-2xl font-bold text-yellow-400">Cuéntame sobre ti</h2>
            </div>
            
            <div className="memorial-input-group">
              <label htmlFor="playerName" className="memorial-label">
                ¿Cómo te llamas, viajero?
              </label>
              <div className="memorial-input-container">
                <input
                  type="text"
                  id="playerName"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  onFocus={() => setFocusedField('playerName')}
                  onBlur={() => setFocusedField(null)}
                  className={`memorial-input ${focusedField === 'playerName' ? 'memorial-input-focused' : ''}`}
                  placeholder="Escribe tu nombre aquí..."
                  maxLength={30}
                />
                <div className="memorial-input-decoration">✨</div>
              </div>
              {playerName && (
                <div className="memorial-preview">
                  <span className="text-yellow-400">Vista previa:</span> "Hola {playerName}..."
                </div>
              )}
            </div>
          </div>

          {/* Sección 2: Ser querido */}
          <div className="memorial-card">
            <div className="memorial-card-header">
              <div className="text-3xl mr-3">💝</div>
              <h2 className="text-2xl font-bold text-yellow-400">El alma que honramos</h2>
            </div>
            
            <div className="memorial-input-group">
              <label htmlFor="memorialName" className="memorial-label">
                ¿A quién recordamos en este viaje sagrado?
              </label>
              <div className="memorial-input-container">
                <input
                  type="text"
                  id="memorialName"
                  value={memorialName}
                  onChange={(e) => setMemorialName(e.target.value)}
                  onFocus={() => setFocusedField('memorialName')}
                  onBlur={() => setFocusedField(null)}
                  className={`memorial-input ${focusedField === 'memorialName' ? 'memorial-input-focused' : ''}`}
                  placeholder="Nombre de tu ser querido..."
                  maxLength={30}
                />
                <div className="memorial-input-decoration">🕯️</div>
              </div>
              {memorialName && (
                <div className="memorial-preview">
                  <span className="text-yellow-400">Vista previa:</span> "...honras a {memorialName}..."
                </div>
              )}
            </div>
          </div>

          {/* Sección 3: Palabras de memoria */}
          <div className="memorial-card">
            <div className="memorial-card-header">
              <div className="text-3xl mr-3">🌸</div>
              <h2 className="text-2xl font-bold text-yellow-400">Pétalos de Memoria</h2>
            </div>
            
            <p className="text-yellow-100 mb-6 text-center opacity-90">
              Tres palabras que florecen cuando piensas en {memorialName || 'esa persona especial'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {keywords.map((keyword, index) => (
                <div key={index} className="memorial-keyword-group">
                  <label className="memorial-keyword-label">
                    <span className="memorial-keyword-number">{index + 1}</span>
                    Palabra {index + 1}
                  </label>
                  
                  <div className="memorial-input-container">
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => handleKeywordChange(index, e.target.value)}
                      onFocus={() => setFocusedField(`keyword-${index}`)}
                      onBlur={() => setFocusedField(null)}
                      className={`memorial-input memorial-keyword-input ${focusedField === `keyword-${index}` ? 'memorial-input-focused' : ''}`}
                      placeholder={`Ej: ${getRandomSuggestions(index)[0] || 'amor'}`}
                      maxLength={20}
                    />
                    <div className="memorial-input-decoration">🌼</div>
                  </div>
                  
                  {/* Sugerencias mejoradas */}
                  <div className="memorial-suggestions">
                    <div className="memorial-suggestions-label">Inspiración:</div>
                    <div className="memorial-suggestions-grid">
                      {getRandomSuggestions(index).slice(0, 3).map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => handleKeywordChange(index, suggestion)}
                          className="memorial-suggestion-btn"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Vista previa completa */}
          {playerName && memorialName && keywords.some(k => k.trim()) && (
            <div className="memorial-preview-card">
              <div className="memorial-preview-header">
                <div className="text-3xl mr-3">🐕</div>
                <h3 className="text-xl font-bold text-yellow-400">El xolo te saluda:</h3>
              </div>
              <div className="memorial-preview-content">
                <p className="text-yellow-100 italic text-lg leading-relaxed">
                  "Hola {playerName}, veo que honras a {memorialName}. 
                  {keywords.filter(k => k.trim()).length > 0 && (
                    <> Las palabras <span className="text-yellow-400 font-semibold">
                      {keywords.filter(k => k.trim()).join(', ')}
                    </span> vivirán en nuestro recorrido sagrado."</>
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Errores */}
          {errors.length > 0 && (
            <div className="memorial-error-card">
              <div className="memorial-error-header">
                <span className="text-3xl mr-3">⚠️</span>
                <span className="text-red-200 font-bold text-lg">Faltan algunos detalles:</span>
              </div>
              <ul className="memorial-error-list">
                {errors.map((error, index) => (
                  <li key={index} className="memorial-error-item">• {error}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Botones */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center pt-8 mt-8">
            <button 
              type="button"
              onClick={onBack}
              className="back-button w-full sm:w-auto"
            >
              ← Volver a Instrucciones
            </button>
            <button 
              type="submit"
              className="game-button text-lg px-8 py-4 w-full sm:w-auto"
              disabled={getCompletionPercentage() < 100}
            >
              {getCompletionPercentage() < 100 
                ? `Completar formulario (${getCompletionPercentage()}%)`
                : '🌟 Comenzar mi Recorrido Sagrado'
              }
            </button>
          </div>
        </form>

        {/* Mensaje inspiracional del xolo */}
        <div className="mt-8 text-center">
          <div className="memorial-xolo-message">
            <div className="flex items-start space-x-4">
              <div className="text-4xl animate-bounce">🐕</div>
              <div className="flex-1 text-left">
                <p className="text-yellow-100 italic text-lg leading-relaxed">
                  "Cada palabra que compartas iluminará nuestro sendero. 
                  No hay respuestas incorrectas, solo recuerdos verdaderos que 
                  honran el amor que permanece."
                </p>
                <p className="text-yellow-400 text-sm mt-2 font-semibold">
                  — Tu guía espiritual, Xolo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}