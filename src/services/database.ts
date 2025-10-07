import { supabase } from '../lib/supabase';
import type { Seleccion, Jugador, JugadorRetro, Equipo, Estadio, QuizPregunta, Puntuacion } from '../lib/supabase';

// Game modes
export type ModoTiempo = '40s' | '60s' | '90s' | 'sin_limite';
export type Dificultad = 'facil' | 'medio' | 'dificil';

// Helper function to handle database errors gracefully
async function handleDatabaseCall<T>(
  databaseCall: () => Promise<{ data: T[] | null; error: any }>,
  fallbackData: T[] = []
): Promise<T[]> {
  try {
    const { data, error } = await databaseCall();
    if (error) {
      console.warn('Database error:', error);
      return fallbackData;
    }
    return data || fallbackData;
  } catch (err) {
    console.warn('Database connection failed:', err);
    return fallbackData;
  }
}

// Generic service factory to reduce code duplication
function createDatabaseService<T>(tableName: string) {
  return {
    async getAll(): Promise<T[]> {
      return handleDatabaseCall(
        () => supabase.from(tableName).select('*').order('nombre')
      );
    },

    async getByDifficulty(dificultad: Dificultad): Promise<T[]> {
      return handleDatabaseCall(
        () => supabase.from(tableName).select('*').eq('dificultad', dificultad).order('nombre')
      );
    },

    async getById(id: string): Promise<T | null> {
      try {
        const { data, error } = await supabase.from(tableName).select('*').eq('id', id).maybeSingle();
        if (error) return null;
        return data;
      } catch {
        return null;
      }
    }
  };
}

// Selecciones (National Teams) Service
export const seleccionesService = createDatabaseService<Seleccion>('selecciones');

// Jugadores (Players) Service
export const jugadoresService = createDatabaseService<Jugador>('jugadores');

// Jugadores Retro Service
export const jugadoresRetroService = createDatabaseService<JugadorRetro>('jugadores_retro');

// Equipos (Teams) Service
export const equiposService = createDatabaseService<Equipo>('equipos');

// Estadios (Stadiums) Service
export const estadiosService = createDatabaseService<Estadio>('estadios');

// Quiz Questions Service
export const quizService = {
  async getAll(): Promise<QuizPregunta[]> {
    return handleDatabaseCall(
      () => supabase.from('quiz_preguntas').select('*').order('created_at')
    );
  },

  async getByCategory(categoria: string): Promise<QuizPregunta[]> {
    return handleDatabaseCall(
      () => supabase.from('quiz_preguntas').select('*').eq('categoria', categoria).order('created_at')
    );
  },

  async getByDifficulty(dificultad: Dificultad): Promise<QuizPregunta[]> {
    return handleDatabaseCall(
      () => supabase.from('quiz_preguntas').select('*').eq('dificultad', dificultad).order('created_at')
    );
  },

  async getRandomQuestions(limit: number = 10, dificultad?: Dificultad): Promise<QuizPregunta[]> {
    try {
      let query = supabase.from('quiz_preguntas').select('*');
      
      if (dificultad) {
        query = query.eq('dificultad', dificultad);
      }
      
      const { data, error } = await query.limit(limit * 3);
      
      if (error) return [];
      
      const shuffled = (data || []).sort(() => Math.random() - 0.5);
      return shuffled.slice(0, limit);
    } catch {
      return [];
    }
  }
};

// Scores Service - Keep for existing leaderboard functionality but don't save new scores
export const puntuacionesService = {
  async getLeaderboard(juego: string, limit: number = 10, dificultad?: string): Promise<Puntuacion[]> {
    try {
      let query = supabase.from('puntuaciones').select('*').eq('juego', juego);
      
      if (dificultad) {
        query = query.eq('dificultad', dificultad);
      }
      
      const { data, error } = await query.order('puntuacion', { ascending: false }).limit(limit);
      
      if (error) return [];
      return data || [];
    } catch {
      return [];
    }
  },

  async getUserScores(usuarioId: string): Promise<Puntuacion[]> {
    try {
      const { data, error } = await supabase
        .from('puntuaciones')
        .select('*')
        .eq('usuario_id', usuarioId)
        .order('created_at', { ascending: false });
      
      if (error) return [];
      return data || [];
    } catch {
      return [];
    }
  }
};

// Utility function to format time
export const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// Utility function to get time limit in seconds
export const getTimeLimit = (modo: ModoTiempo): number => {
  switch (modo) {
    case '40s': return 40;
    case '60s': return 60;
    case '90s': return 90;
    case 'sin_limite': return 0;
    default: return 0;
  }
};