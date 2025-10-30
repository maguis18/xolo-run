import { useState } from 'react';

interface MemorialForm2Props {
  onSubmit: (data: { favoriteMemory: string; specialPlace: string; importantObject: string }) => void;
  onBack: () => void;
  playerName: string;
  memorialName: string;
}

export function MemorialForm2({ onSubmit, onBack, playerName, memorialName }: MemorialForm2Props) {
  const [favoriteMemory, setFavoriteMemory] = useState('');
  const [specialPlace, setSpecialPlace] = useState('');
  const [importantObject, setImportantObject] = useState('');
  const [errors, setErrors] = useState<string[]>([]);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validateForm = () => {
    const newErrors: string[] = [];
    
    if (!favoriteMemory.trim()) {
      newErrors.push('Comparte un recuerdo especial');
    }
    
    if (!specialPlace.trim()) {
      newErrors.push('Menciona un lugar importante');
    }
    
    if (!importantObject.trim()) {
      newErrors.push('Describe un objeto significativo');
    }
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit({
        favoriteMemory: favoriteMemory.trim(),
        specialPlace: specialPlace.trim(),
        importantObject: importantObject.trim()
      });
    }
  };

  const getCompletionPercentage = () => {
    let completed = 0;
    if (favoriteMemory.trim()) completed++;
    if (specialPlace.trim()) completed++;
    if (importantObject.trim()) completed++;
    return Math.round((completed / 3) * 100);
  };

  const memorySuggestions = [
    'Una conversación especial', 'Un día de celebración', 'Un momento de risa',
    'Una enseñanza importante', 'Un abrazo reconfortante', 'Una aventura juntos'
  ];

  const placeSuggestions = [
    'La cocina de casa', 'El jardín', 'Su lugar favorito',
    'Donde se conocieron', 'Un lugar de vacaciones', 'Su rincón especial'
  ];

  const objectSuggestions = [
    'Una fotografía', 'Una joya', 'Un libro',
    'Una prenda de vestir', 'Un objeto de trabajo', 'Un regalo especial'
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Pétalos flotantes de fondo */}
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
            🍞
          </div>
        ))}
      </div>

      <div className="relative z-20 w-full max-w-3xl content-fade-in">
        {/* Header con progreso */}
        <div className="text-center mb-8">
          <div className="xolo-character text-6xl mb-4">🐕</div>
          <h1 className="text-4xl font-bold title-glow mb-2">
            Profundicemos en los Recuerdos
          </h1>
          <p className="text-yellow-100 text-lg subtitle-glow mb-4">
            {playerName}, cuéntame más sobre {memorialName}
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
              Segundo formulario: {getCompletionPercentage()}% completado
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Recuerdo favorito */}
          <div className="memorial-card">
            <div className="memorial-card-header">
              <div className="text-3xl mr-3">💭</div>
              <h2 className="text-2xl font-bold text-yellow-400">Un Recuerdo Especial</h2>
            </div>
            
            <div className="memorial-input-group">
              <label htmlFor="favoriteMemory" className="memorial-label">
                ¿Cuál es tu recuerdo favorito con {memorialName}?
              </label>
              <div className="memorial-input-container">
                <textarea
                  id="favoriteMemory"
                  value={favoriteMemory}
                  onChange={(e) => setFavoriteMemory(e.target.value)}
                  onFocus={() => setFocusedField('favoriteMemory')}
                  onBlur={() => setFocusedField(null)}
                  className={`memorial-textarea ${focusedField === 'favoriteMemory' ? 'memorial-input-focused' : ''}`}
                  placeholder="Describe ese momento especial que siempre llevas en tu corazón..."
                  maxLength={200}
                  rows={4}
                />
                <div className="memorial-input-decoration">💫</div>
              </div>
              
              {/* Sugerencias */}
              <div className="memorial-suggestions">
                <div className="memorial-suggestions-label">Ideas para inspirarte:</div>
                <div className="memorial-suggestions-grid">
                  {memorySuggestions.slice(0, 3).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setFavoriteMemory(suggestion)}
                      className="memorial-suggestion-btn"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Lugar especial */}
          <div className="memorial-card">
            <div className="memorial-card-header">
              <div className="text-3xl mr-3">🏠</div>
              <h2 className="text-2xl font-bold text-yellow-400">Un Lugar Sagrado</h2>
            </div>
            
            <div className="memorial-input-group">
              <label htmlFor="specialPlace" className="memorial-label">
                ¿Cuál era el lugar favorito de {memorialName}?
              </label>
              <div className="memorial-input-container">
                <input
                  type="text"
                  id="specialPlace"
                  value={specialPlace}
                  onChange={(e) => setSpecialPlace(e.target.value)}
                  onFocus={() => setFocusedField('specialPlace')}
                  onBlur={() => setFocusedField(null)}
                  className={`memorial-input ${focusedField === 'specialPlace' ? 'memorial-input-focused' : ''}`}
                  placeholder="El lugar donde más le gustaba estar..."
                  maxLength={50}
                />
                <div className="memorial-input-decoration">🌍</div>
              </div>
              
              {/* Sugerencias */}
              <div className="memorial-suggestions">
                <div className="memorial-suggestions-label">Lugares comunes:</div>
                <div className="memorial-suggestions-grid">
                  {placeSuggestions.slice(0, 3).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setSpecialPlace(suggestion)}
                      className="memorial-suggestion-btn"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Objeto importante */}
          <div className="memorial-card">
            <div className="memorial-card-header">
              <div className="text-3xl mr-3">💎</div>
              <h2 className="text-2xl font-bold text-yellow-400">Un Tesoro Tangible</h2>
            </div>
            
            <div className="memorial-input-group">
              <label htmlFor="importantObject" className="memorial-label">
                ¿Qué objeto te recuerda más a {memorialName}?
              </label>
              <div className="memorial-input-container">
                <input
                  type="text"
                  id="importantObject"
                  value={importantObject}
                  onChange={(e) => setImportantObject(e.target.value)}
                  onFocus={() => setFocusedField('importantObject')}
                  onBlur={() => setFocusedField(null)}
                  className={`memorial-input ${focusedField === 'importantObject' ? 'memorial-input-focused' : ''}`}
                  placeholder="Algo que conservas o que era muy suyo..."
                  maxLength={50}
                />
                <div className="memorial-input-decoration">✨</div>
              </div>
              
              {/* Sugerencias */}
              <div className="memorial-suggestions">
                <div className="memorial-suggestions-label">Objetos significativos:</div>
                <div className="memorial-suggestions-grid">
                  {objectSuggestions.slice(0, 3).map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => setImportantObject(suggestion)}
                      className="memorial-suggestion-btn"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Vista previa */}
          {favoriteMemory && specialPlace && importantObject && (
            <div className="memorial-preview-card">
              <div className="memorial-preview-header">
                <div className="text-3xl mr-3">🐕</div>
                <h3 className="text-xl font-bold text-yellow-400">El xolo comprende:</h3>
              </div>
              <div className="memorial-preview-content">
                <p className="text-yellow-100 italic text-lg leading-relaxed">
                  "Veo que {memorialName} vive en <span className="text-yellow-400 font-semibold">{specialPlace}</span>, 
                  a través de <span className="text-yellow-400 font-semibold">{importantObject}</span>, 
                  y especialmente en ese momento cuando <span className="text-yellow-400 font-semibold">{favoriteMemory.toLowerCase()}</span>."
                </p>
              </div>
            </div>
          )}

          {/* Errores */}
          {errors.length > 0 && (
            <div className="memorial-error-card">
              <div className="memorial-error-header">
                <span className="text-3xl mr-3">⚠️</span>
                <span className="text-red-200 font-bold text-lg">Completa estos campos:</span>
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
              ← Volver al Nivel
            </button>
            <button 
              type="submit"
              className="game-button text-lg px-8 py-4 w-full sm:w-auto"
              disabled={getCompletionPercentage() < 100}
            >
              {getCompletionPercentage() < 100 
                ? `Completar formulario (${getCompletionPercentage()}%)`
                : '🌟 Continuar el Recorrido'
              }
            </button>
          </div>
        </form>

        {/* Mensaje del xolo */}
        <div className="mt-8 text-center">
          <div className="memorial-xolo-message">
            <div className="flex items-start space-x-4">
              <div className="text-4xl animate-bounce">🐕</div>
              <div className="flex-1 text-left">
                <p className="text-yellow-100 italic text-lg leading-relaxed">
                  "Cada detalle que compartes teje el hilo dorado que conecta 
                  este mundo con el siguiente. {memorialName} sonríe al ver 
                  cómo guardas estos tesoros en tu alma."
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