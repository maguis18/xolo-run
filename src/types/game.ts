export interface GameState {
  playerName: string;
  memorialName: string;
  keywords: [string, string, string];
  currentLevel: 1 | 2 | 3;
  lives: number;
  completedLevels: number[];
  ofrendas: Ofrenda[];
  attempts: number;
  calaverita: string | null;
  timestamp: string;
}

export interface Ofrenda {
  id: string;
  name: 'vela' | 'pan' | 'flor';
  displayName: string;
  description: string;
  emoji: string;
  earnedAt: string;
}

export type GameAction = 
  | { type: 'START_GAME'; payload: { playerName: string; memorialName: string; keywords: [string, string, string] } }
  | { type: 'COMPLETE_LEVEL'; payload: { level: number; ofrenda: Ofrenda } }
  | { type: 'LOSE_LIFE' }
  | { type: 'RESTART_LEVEL' }
  | { type: 'GAME_OVER' }
  | { type: 'SET_CALAVERITA'; payload: string }
  | { type: 'RESET_GAME' }
  | { type: 'LOAD_GAME'; payload: GameState };

export interface LevelConfig {
  id: number;
  name: string;
  description: string;
  ofrenda: Ofrenda;
}

export interface XoloMessage {
  text: string;
  duration?: number;
}

// Kiro Integration Types
export interface KiroHooks {
  onGameStart: (data: { memorialName: string; keywords: string[] }) => Promise<string>;
  onLevelStart: (data: { levelId: number; levelName: string; lives: number }) => Promise<string>;
  onLevelComplete: (data: { levelId: number; ofrenda: string; timeElapsed?: number }) => Promise<string>;
  onLevelFail: (data: { levelId: number; livesRemaining: number; attempts: number }) => Promise<string>;
  onLifeLost: (data: { livesRemaining: number; levelId: number }) => Promise<string>;
  onGameOver: (data: { levelsCompleted: number; totalAttempts: number }) => Promise<string>;
  onVictory: (data: { memorialName: string; keywords: string[]; ofrendas: string[] }) => Promise<string>;
}

export interface KiroMCP {
  generateCalaverita: (data: { memorialName: string; keywords: string[]; tone: string }) => Promise<{ calaverita: string; author: string }>;
  getEncouragement: (data: { livesRemaining: number; currentLevel: number; attempts: number; memorialName: string }) => Promise<{ message: string }>;
  storeProgress: (gameState: GameState) => Promise<{ success: boolean; timestamp: string }>;
  loadProgress: (playerName?: string) => Promise<{ gameState: GameState | null; exists: boolean }>;
}