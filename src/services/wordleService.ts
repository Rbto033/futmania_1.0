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

// Wordle Jugadores Service
export const wordleJugadoresService = {
  async getAll(): Promise<WordleJugador[]> {
    return handleWordleCall(
      () => supabase.from('wordle_jugadores').select('*').order('jugador_nombre')
    );
  },

  async getByDifficulty(dificultad: WordleDificultad): Promise<WordleJugador[]> {
    return handleWordleCall(
      () => supabase.from('wordle_jugadores').select('*').eq('dificultad', dificultad).order('jugador_nombre')
    );
  },

  async getRandomByDifficulty(dificultad: WordleDificultad): Promise<WordleJugador | null> {
    try {
      const players = await this.getByDifficulty(dificultad);
      if (players.length === 0) return null;
      
      const randomIndex = Math.floor(Math.random() * players.length);
      return players[randomIndex];
    } catch (err) {
      console.warn('Error getting random player:', err);
      return null;
    }
  },

  async getRandomPlayer(): Promise<WordleJugador | null> {
    try {
      const allPlayers = await this.getAll();
      if (allPlayers.length === 0) return null;
      
      const randomIndex = Math.floor(Math.random() * allPlayers.length);
      return allPlayers[randomIndex];
    } catch (err) {
      console.warn('Error getting random player:', err);
      return null;
    }
  }
};

// Wordle Equipos Service
export const wordleEquiposService = {
  async getAll(): Promise<WordleEquipo[]> {
    return handleWordleCall(
      () => supabase.from('wordle_equipos').select('*').order('equipo_nombre')
    );
  },

  async getByDifficulty(dificultad: WordleDificultad): Promise<WordleEquipo[]> {
    return handleWordleCall(
      () => supabase.from('wordle_equipos').select('*').eq('dificultad', dificultad).order('equipo_nombre')
    );
  },

  async getRandomByDifficulty(dificultad: WordleDificultad): Promise<WordleEquipo | null> {
    try {
      const teams = await this.getByDifficulty(dificultad);
      if (teams.length === 0) return null;
      
      const randomIndex = Math.floor(Math.random() * teams.length);
      return teams[randomIndex];
    } catch (err) {
      console.warn('Error getting random team:', err);
      return null;
    }
  },

  async getRandomTeam(): Promise<WordleEquipo | null> {
    try {
      const allTeams = await this.getAll();
      if (allTeams.length === 0) return null;
      
      const randomIndex = Math.floor(Math.random() * allTeams.length);
      return allTeams[randomIndex];
    } catch (err) {
      console.warn('Error getting random team:', err);
      return null;
    }
  }
};