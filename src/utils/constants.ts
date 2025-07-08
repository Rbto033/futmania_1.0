// Centralized constants
export const GAME_CONSTANTS = {
  MAX_GUESSES: 6,
  TIMER_INTERVALS: {
    SECOND: 1000,
    RESULT_DISPLAY: 3000,
    NEXT_QUESTION: 2000
  },
  POINTS: {
    NO_HINTS: 5,
    ONE_HINT: 4,
    TWO_HINTS: 3,
    THREE_PLUS_HINTS: 1,
    WORDLE_BASE: 6
  },
  BREAKPOINTS: {
    SM: 640,
    MD: 768,
    LG: 1024,
    XL: 1280
  }
} as const;

export const GAME_TYPES = {
  QUIZ: 'quiz',
  GUESS_PLAYER: 'guess-player',
  GUESS_TEAM: 'guess-team',
  GUESS_NATIONAL: 'guess-national',
  GUESS_STADIUM: 'guess-stadium',
  PLAYER_COMPARISON: 'player-comparison',
  RAPID_FIRE_TRIVIA: 'rapid-fire-trivia',
  GUESS_PLAYER_RETRO: 'guess-player-retro',
  WORDLE_PLAYER: 'wordle-player',
  WORDLE_TEAM: 'wordle-team'
} as const;

export const DIFFICULTY_COLORS = {
  facil: 'from-green-500 to-green-600',
  medio: 'from-yellow-500 to-yellow-600',
  dificil: 'from-red-600 to-red-700'
} as const;

export const TIME_MODE_COLORS = {
  '40s': 'text-red-600',
  '60s': 'text-yellow-600',
  '90s': 'text-green-600',
  'sin_limite': 'text-blue-600'
} as const;