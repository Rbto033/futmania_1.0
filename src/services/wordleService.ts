import { supabase } from '../lib/supabase';

// Types for Wordle data
export interface WordleJugador {
  id: string;
  jugador_nombre: string;
  pistas: string[];
  dificultad: string;
  created_at: string;
  updated_at: string;
}

export interface WordleEquipo {
  id: string;
  equipo_nombre: string;
  pistas: string[];
  dificultad: string;
  created_at: string;
  updated_at: string;
}

export type WordleDificultad = 'facil' | 'medio' | 'dificil';

// Helper function to handle database errors gracefully
async function handleWordleCall<T>(
  databaseCall: () => Promise<{ data: T[] | null; error: any }>
): Promise<T[]> {
  try {
    const { data, error } = await databaseCall();
    if (error) {
      console.warn('Wordle database error:', error);
      return [];
    }
    return data || [];
  } catch (err) {
    console.warn('Wordle database connection failed:', err);
    return [];
  }
}

// Generic helper to get random item from array
function getRandomItem<T>(items: T[]): T | null {
  if (items.length === 0) return null;
  return items[Math.floor(Math.random() * items.length)];
}

// Generic Wordle service factory
function createWordleService<T>(tableName: string, orderColumn: string) {
  return {
    async getAll(): Promise<T[]> {
      return handleWordleCall(
        () => supabase.from(tableName).select('*').order(orderColumn)
      );
    },

    async getByDifficulty(dificultad: WordleDificultad): Promise<T[]> {
      return handleWordleCall(
        () => supabase.from(tableName).select('*').eq('dificultad', dificultad).order(orderColumn)
      );
    },

    async getRandomByDifficulty(dificultad: WordleDificultad): Promise<T | null> {
      try {
        const items = await this.getByDifficulty(dificultad);
        return getRandomItem(items);
      } catch (err) {
        console.warn(`Error getting random item from ${tableName}:`, err);
        return null;
      }
    },

    async getRandom(): Promise<T | null> {
      try {
        const allItems = await this.getAll();
        return getRandomItem(allItems);
      } catch (err) {
        console.warn(`Error getting random item from ${tableName}:`, err);
        return null;
      }
    }
  };
}

// Wordle Jugadores Service
export const wordleJugadoresService = {
  ...createWordleService<WordleJugador>('wordle_jugadores', 'jugador_nombre'),
  async getRandomPlayer(): Promise<WordleJugador | null> {
    return this.getRandom();
  }
};

// Wordle Equipos Service
export const wordleEquiposService = {
  ...createWordleService<WordleEquipo>('wordle_equipos', 'equipo_nombre'),
  async getRandomTeam(): Promise<WordleEquipo | null> {
    return this.getRandom();
  }
};