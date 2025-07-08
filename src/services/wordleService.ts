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

// Mock data as fallback
const mockJugadores: WordleJugador[] = [
  {
    id: '1',
    jugador_nombre: 'MESSI',
    pistas: ['Argentino, considerado uno de los mejores de todos los tiempos', 'Jugó la mayor parte de su carrera en Barcelona', 'Ganó 8 Balones de Oro', 'Campeón del mundo en 2022', 'Actualmente juega en Inter Miami'],
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    jugador_nombre: 'RONALDO',
    pistas: ['Portugués, ha jugado en varios clubes top', 'Máximo goleador en la historia del fútbol', 'Ha ganado 5 Balones de Oro', 'Conocido como CR7', 'Actualmente juega en Arabia Saudí'],
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '3',
    jugador_nombre: 'NEYMAR',
    pistas: ['Brasileño, extremo muy habilidoso', 'Jugó en Barcelona junto a Messi', 'Se trasladó al PSG por una cifra récord', 'Conocido por sus dribles y habilidades', 'Actualmente juega en Arabia Saudí'],
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '4',
    jugador_nombre: 'BENZEMA',
    pistas: ['Francés, delantero centro', 'Leyenda del Real Madrid', 'Ganó el Balón de Oro en 2022', 'Se mudó a Arabia Saudí en 2023', 'Conocido por su técnica refinada'],
    dificultad: 'medio',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '5',
    jugador_nombre: 'PEDRI',
    pistas: ['Español, centrocampista joven', 'Juega en el Barcelona', 'Ganó el Golden Boy en 2021', 'Clave en la Eurocopa 2021', 'Considerado una gran promesa'],
    dificultad: 'dificil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

const mockEquipos: WordleEquipo[] = [
  {
    id: '1',
    equipo_nombre: 'MADRID',
    pistas: ['Club español, el más exitoso de Europa', 'Juega en el Santiago Bernabéu', 'Conocido como "Los Blancos"', 'Ha ganado más Champions League que nadie', 'Rival clásico del Barcelona'],
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    equipo_nombre: 'BARCELONA',
    pistas: ['Club español, rival del Real Madrid', 'Juega en el Camp Nou', 'Conocido como "Barça"', 'Colores azul y granate', 'Famoso por su estilo de juego'],
    dificultad: 'facil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '3',
    equipo_nombre: 'ARSENAL',
    pistas: ['Club inglés de Londres', 'Conocido como "The Gunners"', 'Juega en el Emirates Stadium', 'Colores rojo y blanco', 'Famoso por su estilo de juego ofensivo'],
    dificultad: 'medio',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '4',
    equipo_nombre: 'BETIS',
    pistas: ['Club español de Sevilla', 'Rival del Sevilla FC', 'Color verde característico', 'Conocido como "Los Verdiblancos"', 'Juega en el Benito Villamarín'],
    dificultad: 'dificil',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

// Helper function to handle database errors gracefully
async function handleWordleCall<T>(
  databaseCall: () => Promise<{ data: T[] | null; error: any }>,
  mockData: T[]
): Promise<T[]> {
  try {
    const { data, error } = await databaseCall();
    if (error) {
      console.warn('Wordle database error, using mock data:', error);
      return mockData;
    }
    return data || mockData;
  } catch (err) {
    console.warn('Wordle database connection failed, using mock data:', err);
    return mockData;
  }
}

// Wordle Jugadores Service
export const wordleJugadoresService = {
  async getAll(): Promise<WordleJugador[]> {
    return handleWordleCall(
      () => supabase.from('wordle_jugadores').select('*').order('jugador_nombre'),
      mockJugadores
    );
  },

  async getByDifficulty(dificultad: WordleDificultad): Promise<WordleJugador[]> {
    return handleWordleCall(
      () => supabase.from('wordle_jugadores').select('*').eq('dificultad', dificultad).order('jugador_nombre'),
      mockJugadores.filter(j => j.dificultad === dificultad)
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
      const filtered = mockJugadores.filter(j => j.dificultad === dificultad);
      if (filtered.length === 0) return null;
      return filtered[Math.floor(Math.random() * filtered.length)];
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
      if (mockJugadores.length === 0) return null;
      return mockJugadores[Math.floor(Math.random() * mockJugadores.length)];
    }
  }
};

// Wordle Equipos Service
export const wordleEquiposService = {
  async getAll(): Promise<WordleEquipo[]> {
    return handleWordleCall(
      () => supabase.from('wordle_equipos').select('*').order('equipo_nombre'),
      mockEquipos
    );
  },

  async getByDifficulty(dificultad: WordleDificultad): Promise<WordleEquipo[]> {
    return handleWordleCall(
      () => supabase.from('wordle_equipos').select('*').eq('dificultad', dificultad).order('equipo_nombre'),
      mockEquipos.filter(e => e.dificultad === dificultad)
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
      const filtered = mockEquipos.filter(e => e.dificultad === dificultad);
      if (filtered.length === 0) return null;
      return filtered[Math.floor(Math.random() * filtered.length)];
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
      if (mockEquipos.length === 0) return null;
      return mockEquipos[Math.floor(Math.random() * mockEquipos.length)];
    }
  }
};