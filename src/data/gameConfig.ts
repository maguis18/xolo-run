import type { LevelConfig, Ofrenda } from '../types/game';

export const OFRENDAS: Record<string, Ofrenda> = {
  vela: {
    id: 'vela',
    name: 'vela',
    displayName: 'Vela',
    description: 'Luz que guía en la oscuridad',
    emoji: '🕯️',
    earnedAt: ''
  },
  pan: {
    id: 'pan',
    name: 'pan',
    displayName: 'Pan de Muerto',
    description: 'Alimento del alma',
    emoji: '🍞',
    earnedAt: ''
  },
  flor: {
    id: 'flor',
    name: 'flor',
    displayName: 'Flor de Cempasúchil',
    description: 'Camino de regreso a casa',
    emoji: '🌼',
    earnedAt: ''
  }
};

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    name: 'Puente de Cempasúchil',
    description: 'Forma el sendero con pétalos de memoria',
    ofrenda: OFRENDAS.vela
  },
  {
    id: 2,
    name: 'Memoria en Calacas',
    description: 'Encuentra los pares que se corresponden',
    ofrenda: OFRENDAS.pan
  },
  {
    id: 3,
    name: 'Itzcuintlán',
    description: 'Cruza el río con fe y timing',
    ofrenda: OFRENDAS.flor
  }
];

export const MEMORY_WORDS = [
  'risa', 'música', 'baile', 'familia', 'cocina', 'abrazo', 'voz'
];

export const MEMORY_PAIRS = [
  { id: 'vela', offering: '🕯️', meaning: 'Luz' },
  { id: 'pan', offering: '🍞', meaning: 'Afecto' },
  { id: 'flor', offering: '🌼', meaning: 'Guía' }
];

export const INITIAL_GAME_STATE = {
  playerName: '',
  memorialName: '',
  keywords: ['', '', ''] as [string, string, string],
  currentLevel: 1 as const,
  lives: 3,
  completedLevels: [],
  ofrendas: [],
  attempts: 0,
  calaverita: null,
  timestamp: new Date().toISOString()
};