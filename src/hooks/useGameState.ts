import { useReducer, useEffect } from 'react';
import type { GameState, GameAction } from '../types/game';
import { INITIAL_GAME_STATE } from '../data/gameConfig';

const STORAGE_KEY = 'xolo-run-game-state';

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME':
      return {
        ...INITIAL_GAME_STATE,
        ...action.payload,
        timestamp: new Date().toISOString()
      };
    
    case 'COMPLETE_LEVEL':
      const newOfrendas = [...state.ofrendas, { ...action.payload.ofrenda, earnedAt: new Date().toISOString() }];
      const newCompletedLevels = [...state.completedLevels, action.payload.level];
      
      return {
        ...state,
        completedLevels: newCompletedLevels,
        ofrendas: newOfrendas,
        currentLevel: (action.payload.level < 3 ? action.payload.level + 1 : state.currentLevel) as 1 | 2 | 3,
        timestamp: new Date().toISOString()
      };
    
    case 'LOSE_LIFE':
      return {
        ...state,
        lives: Math.max(0, state.lives - 1),
        attempts: state.attempts + 1,
        timestamp: new Date().toISOString()
      };
    
    case 'RESTART_LEVEL':
      return {
        ...state,
        attempts: state.attempts + 1,
        timestamp: new Date().toISOString()
      };
    
    case 'GAME_OVER':
      return {
        ...state,
        lives: 0,
        timestamp: new Date().toISOString()
      };
    
    case 'SET_CALAVERITA':
      return {
        ...state,
        calaverita: action.payload,
        timestamp: new Date().toISOString()
      };
    
    case 'RESET_GAME':
      return {
        ...INITIAL_GAME_STATE,
        timestamp: new Date().toISOString()
      };
    
    case 'LOAD_GAME':
      return action.payload;
    
    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, INITIAL_GAME_STATE);

  // Load game state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: 'LOAD_GAME', payload: parsedState });
      } catch (error) {
        console.error('Error loading saved game state:', error);
      }
    }
  }, []);

  // Save game state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const saveProgress = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  };

  const loadProgress = (): GameState | null => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        return JSON.parse(savedState);
      } catch (error) {
        console.error('Error loading progress:', error);
        return null;
      }
    }
    return null;
  };

  const resetGame = () => {
    localStorage.removeItem(STORAGE_KEY);
    dispatch({ type: 'RESET_GAME' });
  };

  return {
    state,
    dispatch,
    saveProgress,
    loadProgress,
    resetGame
  };
}