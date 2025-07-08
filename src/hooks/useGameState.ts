// Custom hook for managing game state across components
import { useState, useCallback } from 'react';
import { localStorageService } from '../services/localStorage';
import type { Dificultad, ModoTiempo } from '../services/database';

export interface GameState {
  gameMode: 'selector' | 'playing' | 'complete';
  difficulty: Dificultad;
  timeMode: ModoTiempo;
  score: number;
  currentQuestion: number;
  timeLeft: number;
  gameEnded: boolean;
  canPlay: boolean;
  timeUntilReset: number;
}

export const useGameState = (gameType: string) => {
  const [gameState, setGameState] = useState<GameState>({
    gameMode: 'selector',
    difficulty: 'medio',
    timeMode: 'sin_limite',
    score: 0,
    currentQuestion: 0,
    timeLeft: 0,
    gameEnded: false,
    canPlay: true,
    timeUntilReset: 0,
  });

  const checkDailyAttempt = useCallback(() => {
    const canPlayToday = localStorageService.canPlayToday(gameType);
    const timeUntil = canPlayToday ? 0 : localStorageService.getTimeUntilReset();
    
    setGameState(prev => ({
      ...prev,
      canPlay: canPlayToday,
      timeUntilReset: timeUntil
    }));
  }, [gameType]);

  const updateGameState = useCallback((updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
  }, []);

  const resetGame = useCallback(() => {
    setGameState({
      gameMode: 'selector',
      difficulty: 'medio',
      timeMode: 'sin_limite',
      score: 0,
      currentQuestion: 0,
      timeLeft: 0,
      gameEnded: false,
      canPlay: true,
      timeUntilReset: 0,
    });
    checkDailyAttempt();
  }, [checkDailyAttempt]);

  const finishGame = useCallback((completed: boolean, won: boolean) => {
    localStorageService.recordAttempt(gameType, gameState.score, completed, won);
    setGameState(prev => ({
      ...prev,
      gameEnded: true,
      gameMode: 'complete'
    }));
  }, [gameType, gameState.score]);

  return {
    gameState,
    updateGameState,
    resetGame,
    finishGame,
    checkDailyAttempt
  };
};