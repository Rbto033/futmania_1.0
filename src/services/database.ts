import { supabase } from '../lib/supabase';
import type { Seleccion, Jugador, JugadorRetro, Equipo, Estadio, QuizPregunta, Puntuacion } from '../lib/supabase';

// Game modes
export type ModoTiempo = '40s' | '60s' | '90s' | 'sin_limite';
export type Dificultad = 'facil' | 'medio' | 'dificil';

// Mock data for when Supabase is not available
const mockSelecciones: Seleccion[] = [
  {
    id: '1',
    nombre: 'Argentina',
    respuestas_correctas: ['argentina'],
    continente: 'América del Sur',
    copas_mundo: 3,
    ranking_fifa: 1,
    confederacion: 'CONMEBOL',
    bandera_emoji: '🇦🇷',
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    nombre: 'Brasil',
    respuestas_correctas: ['brasil', 'brazil'],
    continente: 'América del Sur',
    copas_mundo: 5,
    ranking_fifa: 2,
    confederacion: 'CONMEBOL',
    bandera_emoji: '🇧🇷',
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

const mockJugadores: Jugador[] = [
  {
    id: '1',
    nombre: 'Lionel Messi',
    respuestas_correctas: ['messi', 'lionel messi'],
    posicion: 'Delantero',
    nacionalidad: 'Argentina',
    club_actual: 'Inter Miami',
    pistas: ['Considerado uno de los mejores de todos los tiempos', 'Ganó 8 Balones de Oro', 'Campeón del mundo con Argentina'],
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

const mockEquipos: Equipo[] = [
  {
    id: '1',
    nombre: 'Real Madrid',
    respuestas_correctas: ['real madrid', 'madrid'],
    pais: 'España',
    liga: 'La Liga',
    fundado: 1902,
    colores: ['Blanco'],
    estadio: 'Santiago Bernabéu',
    emoji: '⚪',
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

const mockEstadios: Estadio[] = [
  {
    id: '1',
    nombre: 'Santiago Bernabéu',
    respuestas_correctas: ['santiago bernabeu', 'bernabeu'],
    ciudad: 'Madrid',
    pais: 'España',
    capacidad: 81044,
    equipo_local: 'Real Madrid',
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

const mockQuizPreguntas: QuizPregunta[] = [
  {
    id: '1',
    pregunta: '¿Cuántos jugadores tiene cada equipo en el campo?',
    opciones: ['10', '11', '12', '9'],
    respuesta_correcta: 1,
    categoria: 'reglas',
    dificultad: 'facil',
    explicacion: 'Cada equipo tiene 11 jugadores en el campo, incluyendo el portero.',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

// Helper function to handle database errors gracefully
async function handleDatabaseCall<T>(
  databaseCall: () => Promise<{ data: T[] | null; error: any }>,
  mockData: T[]
): Promise<T[]> {
  try {
    const { data, error } = await databaseCall();
    if (error) {
      console.warn('Database error, using mock data:', error);
      return mockData;
    }
    return data || mockData;
  } catch (err) {
    console.warn('Database connection failed, using mock data:', err);
    return mockData;
  }
}

// Selecciones (National Teams) Service
export const seleccionesService = {
  async getAll(): Promise<Seleccion[]> {
    return handleDatabaseCall(
      () => supabase.from('selecciones').select('*').order('nombre'),
      mockSelecciones
    );
  },

  async getByDifficulty(dificultad: Dificultad): Promise<Seleccion[]> {
    return handleDatabaseCall(
      () => supabase.from('selecciones').select('*').eq('dificultad', dificultad).order('nombre'),
      mockSelecciones.filter(s => s.dificultad === dificultad)
    );
  },

  async getById(id: string): Promise<Seleccion | null> {
    try {
      const { data, error } = await supabase.from('selecciones').select('*').eq('id', id).single();
      if (error) return mockSelecciones.find(s => s.id === id) || null;
      return data;
    } catch {
      return mockSelecciones.find(s => s.id === id) || null;
    }
  },

  async create(seleccion: Omit<Seleccion, 'id' | 'created_at' | 'updated_at'>): Promise<Seleccion> {
    try {
      const { data, error } = await supabase.from('selecciones').insert(seleccion).select().single();
      if (error) throw error;
      return data;
    } catch (err) {
      throw err;
    }
  },

  async update(id: string, updates: Partial<Seleccion>): Promise<Seleccion> {
    try {
      const { data, error } = await supabase
        .from('selecciones')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      throw err;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const { error } = await supabase.from('selecciones').delete().eq('id', id);
      if (error) throw error;
    } catch (err) {
      throw err;
    }
  }
};

// Jugadores (Players) Service
export const jugadoresService = {
  async getAll(): Promise<Jugador[]> {
    return handleDatabaseCall(
      () => supabase.from('jugadores').select('*').order('nombre'),
      mockJugadores
    );
  },

  async getByDifficulty(dificultad: Dificultad): Promise<Jugador[]> {
    return handleDatabaseCall(
      () => supabase.from('jugadores').select('*').eq('dificultad', dificultad).order('nombre'),
      mockJugadores.filter(j => j.dificultad === dificultad)
    );
  },

  async getById(id: string): Promise<Jugador | null> {
    try {
      const { data, error } = await supabase.from('jugadores').select('*').eq('id', id).single();
      if (error) return mockJugadores.find(j => j.id === id) || null;
      return data;
    } catch {
      return mockJugadores.find(j => j.id === id) || null;
    }
  },

  async create(jugador: Omit<Jugador, 'id' | 'created_at' | 'updated_at'>): Promise<Jugador> {
    try {
      const { data, error } = await supabase.from('jugadores').insert(jugador).select().single();
      if (error) throw error;
      return data;
    } catch (err) {
      throw err;
    }
  },

  async update(id: string, updates: Partial<Jugador>): Promise<Jugador> {
    try {
      const { data, error } = await supabase
        .from('jugadores')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      throw err;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const { error } = await supabase.from('jugadores').delete().eq('id', id);
      if (error) throw error;
    } catch (err) {
      throw err;
    }
  }
};

// Jugadores Retro Service
export const jugadoresRetroService = {
  async getAll(): Promise<JugadorRetro[]> {
    return handleDatabaseCall(
      () => supabase.from('jugadores_retro').select('*').order('nombre'),
      []
    );
  },

  async getByDifficulty(dificultad: Dificultad): Promise<JugadorRetro[]> {
    return handleDatabaseCall(
      () => supabase.from('jugadores_retro').select('*').eq('dificultad', dificultad).order('nombre'),
      []
    );
  },

  async getById(id: string): Promise<JugadorRetro | null> {
    try {
      const { data, error } = await supabase.from('jugadores_retro').select('*').eq('id', id).single();
      if (error) return null;
      return data;
    } catch {
      return null;
    }
  }
};

// Equipos (Teams) Service
export const equiposService = {
  async getAll(): Promise<Equipo[]> {
    return handleDatabaseCall(
      () => supabase.from('equipos').select('*').order('nombre'),
      mockEquipos
    );
  },

  async getByDifficulty(dificultad: Dificultad): Promise<Equipo[]> {
    return handleDatabaseCall(
      () => supabase.from('equipos').select('*').eq('dificultad', dificultad).order('nombre'),
      mockEquipos.filter(e => e.dificultad === dificultad)
    );
  },

  async getById(id: string): Promise<Equipo | null> {
    try {
      const { data, error } = await supabase.from('equipos').select('*').eq('id', id).single();
      if (error) return mockEquipos.find(e => e.id === id) || null;
      return data;
    } catch {
      return mockEquipos.find(e => e.id === id) || null;
    }
  },

  async create(equipo: Omit<Equipo, 'id' | 'created_at' | 'updated_at'>): Promise<Equipo> {
    try {
      const { data, error } = await supabase.from('equipos').insert(equipo).select().single();
      if (error) throw error;
      return data;
    } catch (err) {
      throw err;
    }
  },

  async update(id: string, updates: Partial<Equipo>): Promise<Equipo> {
    try {
      const { data, error } = await supabase
        .from('equipos')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return data;
    } catch (err) {
      throw err;
    }
  },

  async delete(id: string): Promise<void> {
    try {
      const { error } = await supabase.from('equipos').delete().eq('id', id);
      if (error) throw error;
    } catch (err) {
      throw err;
    }
  }
};

// Estadios (Stadiums) Service
export const estadiosService = {
  async getAll(): Promise<Estadio[]> {
    return handleDatabaseCall(
      () => supabase.from('estadios').select('*').order('nombre'),
      mockEstadios
    );
  },

  async getByDifficulty(dificultad: Dificultad): Promise<Estadio[]> {
    return handleDatabaseCall(
      () => supabase.from('estadios').select('*').eq('dificultad', dificultad).order('nombre'),
      mockEstadios.filter(e => e.dificultad === dificultad)
    );
  },

  async getById(id: string): Promise<Estadio | null> {
    try {
      const { data, error } = await supabase.from('estadios').select('*').eq('id', id).single();
      if (error) return mockEstadios.find(e => e.id === id) || null;
      return data;
    } catch {
      return mockEstadios.find(e => e.id === id) || null;
    }
  }
};

// Quiz Questions Service
export const quizService = {
  async getAll(): Promise<QuizPregunta[]> {
    return handleDatabaseCall(
      () => supabase.from('quiz_preguntas').select('*').order('created_at'),
      mockQuizPreguntas
    );
  },

  async getByCategory(categoria: string): Promise<QuizPregunta[]> {
    return handleDatabaseCall(
      () => supabase.from('quiz_preguntas').select('*').eq('categoria', categoria).order('created_at'),
      mockQuizPreguntas.filter(q => q.categoria === categoria)
    );
  },

  async getByDifficulty(dificultad: Dificultad): Promise<QuizPregunta[]> {
    return handleDatabaseCall(
      () => supabase.from('quiz_preguntas').select('*').eq('dificultad', dificultad).order('created_at'),
      mockQuizPreguntas.filter(q => q.dificultad === dificultad)
    );
  },

  async getRandomQuestions(limit: number = 10, dificultad?: Dificultad): Promise<QuizPregunta[]> {
    try {
      let query = supabase.from('quiz_preguntas').select('*');
      
      if (dificultad) {
        query = query.eq('dificultad', dificultad);
      }
      
      const { data, error } = await query.limit(limit * 3);
      
      if (error) {
        const filtered = dificultad ? mockQuizPreguntas.filter(q => q.dificultad === dificultad) : mockQuizPreguntas;
        return filtered.sort(() => Math.random() - 0.5).slice(0, limit);
      }
      
      const shuffled = (data || []).sort(() => Math.random() - 0.5);
      return shuffled.slice(0, limit);
    } catch {
      const filtered = dificultad ? mockQuizPreguntas.filter(q => q.dificultad === dificultad) : mockQuizPreguntas;
      return filtered.sort(() => Math.random() - 0.5).slice(0, limit);
    }
  },

  async create(pregunta: Omit<QuizPregunta, 'id' | 'created_at' | 'updated_at'>): Promise<QuizPregunta> {
    try {
      const { data, error } = await supabase.from('quiz_preguntas').insert(pregunta).select().single();
      if (error) throw error;
      return data;
    } catch (err) {
      throw err;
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

// Utility function to check if answer is correct (case-insensitive)
export const checkAnswer = (userAnswer: string, correctAnswers: string[]): boolean => {
  const normalizedUserAnswer = userAnswer.toLowerCase().trim();
  return correctAnswers.some(answer => 
    answer.toLowerCase().trim() === normalizedUserAnswer
  );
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