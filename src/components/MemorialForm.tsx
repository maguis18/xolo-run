import React, { useState } from 'react';

interface MemorialFormProps {
  onSubmit: (data: { playerName: string; memorialName: string; keywords: [string, string, string] }) => void;
}

export const MemorialForm: React.FC<MemorialFormProps> = ({ onSubmit }) => {
  const [playerName, setPlayerName] = useState('');
  const [memorialName, setMemorialName] = useState('');
  const [keywords, setKeywords] = useState<[string, string, string]>(['', '', '']);
  const [errors, setErrors] = useState<string[]>([]);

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

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-mictlan-purple via-purple-900 to-purple-800">
      {/* Floating petals background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }, (_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          >
            🌼
          </div>
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-aztec-gold mb-2">
            Xolo Run
          </h1>
          <p className="text-bone-white text-lg font-xolo">
            Recorridos de Recuerdo
          </p>
          <div className="mt-4 text-6xl">🐕</div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="xolo-dialog">
            <h2 className="text-xl font-bold text-aztec-gold mb-4 text-center">
              Honremos a tu ser querido
            </h2>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="playerName" className="block text-bone-white font-semibold mb-2">
                  Tu nombre:
                </label>
                <input
                  type="text"
                  id="playerName"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-bone-white text-mictlan-purple font-semibold focus:outline-none focus:ring-2 focus:ring-aztec-gold"
                  placeholder="¿Cómo te llamas?"
                />
              </div>

              <div>
                <label htmlFor="memorialName" className="block text-bone-white font-semibold mb-2">
                  ¿A quién honramos hoy?
                </label>
                <input
                  type="text"
                  id="memorialName"
                  value={memorialName}
                  onChange={(e) => setMemorialName(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg bg-bone-white text-mictlan-purple font-semibold focus:outline-none focus:ring-2 focus:ring-aztec-gold"
                  placeholder="Nombre de tu ser querido"
                />
              </div>

              <div>
                <label className="block text-bone-white font-semibold mb-2">
                  Tres palabras que lo/la recuerden:
                </label>
                <div className="space-y-2">
                  {keywords.map((keyword, index) => (
                    <input
                      key={index}
                      type="text"
                      value={keyword}
                      onChange={(e) => handleKeywordChange(index, e.target.value)}
                      className="w-full px-4 py-2 rounded-lg bg-bone-white text-mictlan-purple font-semibold focus:outline-none focus:ring-2 focus:ring-aztec-gold"
                      placeholder={`Palabra ${index + 1} (ej: risa, música, abrazo)`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {errors.length > 0 && (
              <div className="mt-4 p-3 bg-red-600 bg-opacity-20 border border-red-400 rounded-lg">
                <ul className="text-red-200 text-sm space-y-1">
                  {errors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="submit"
              className="w-full mt-6 game-button"
            >
              Comenzar el Recorrido
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};