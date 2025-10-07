// Utility functions for game logic
import type { Dificultad } from '../services/database';
import { GAME_CONSTANTS } from './constants';

export const calculatePoints = (hintsUsed: number): number => {
  switch (hintsUsed) {
    case 0: return GAME_CONSTANTS.POINTS.NO_HINTS;
    case 1: return GAME_CONSTANTS.POINTS.ONE_HINT;
    case 2: return GAME_CONSTANTS.POINTS.TWO_HINTS;
    default: return GAME_CONSTANTS.POINTS.THREE_PLUS_HINTS;
  }
};

export const calculateWordlePoints = (attempts: number): number => {
  return Math.max(GAME_CONSTANTS.POINTS.WORDLE_BASE - attempts, 1);
};

export const normalizeAnswer = (answer: string): string => {
  return answer.toLowerCase().trim();
};

export const checkAnswer = (userAnswer: string, correctAnswers: string[]): boolean => {
  const normalizedUserAnswer = normalizeAnswer(userAnswer);
  return correctAnswers.some(answer => 
    normalizeAnswer(answer) === normalizedUserAnswer
  );
};

export const formatTimeUntilReset = (ms: number): string => {
  const hours = Math.floor(ms / (1000 * 60 * 60));
  const minutes = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}m`;
};

export const getDifficultyColor = (difficulty: Dificultad): string => {
  const colors = {
    facil: 'text-green-600 dark:text-green-400',
    medio: 'text-yellow-600 dark:text-yellow-400',
    dificil: 'text-red-600 dark:text-red-400'
  };
  return colors[difficulty];
};

export const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    if (i !== j) {
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  }
  return shuffled;
};

export const getRandomElement = <T>(array: T[]): T => {
  return array[Math.floor(Math.random() * array.length)];
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};