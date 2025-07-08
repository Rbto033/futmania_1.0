import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not found.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);


// Database types
export interface Seleccion {
  id: string;
  nombre: string;
  logo_url?: string;
  respuestas_correctas: string[];
  continente?: string;
  copas_mundo?: number;
  ranking_fifa?: number;
  confederacion?: string;
  bandera_emoji?: string;
  dificultad: string;
  created_at: string;
  updated_at: string;
}

export interface Jugador {
  id: string;
  nombre: string;
  avatar_url?: string;
  respuestas_correctas: string[];
  posicion?: string;
  nacionalidad?: string;
  club_actual?: string;
  fecha_nacimiento?: string;
  pistas: string[];
  dificultad: string;
  goles?: number;
  partidos_jugados?: number;
  asistencias?: number;
  valor_actual?: number;
  created_at: string;
  updated_at: string;
}

export interface JugadorRetro {
  id: string;
  nombre: string;
  avatar_url?: string;
  respuestas_correctas: string[];
  posicion?: string;
  nacionalidad?: string;
  epoca?: string;
  equipos_historicos?: string[];
  logros?: string[];
  pistas: string[];
  dificultad: string;
  created_at: string;
  updated_at: string;
}

export interface Equipo {
  id: string;
  nombre: string;
  logo_url?: string;
  respuestas_correctas: string[];
  pais?: string;
  liga?: string;
  fundado?: number;
  colores: string[];
  estadio?: string;
  emoji?: string;
  dificultad: string;
  created_at: string;
  updated_at: string;
}

export interface Estadio {
  id: string;
  nombre: string;
  imagen_url?: string;
  respuestas_correctas: string[];
  ciudad?: string;
  pais?: string;
  capacidad?: number;
  equipo_local?: string;
  inaugurado?: number;
  dificultad: string;
  created_at: string;
  updated_at: string;
}

export interface QuizPregunta {
  id: string;
  pregunta: string;
  opciones: string[];
  respuesta_correcta: number;
  categoria?: string;
  dificultad?: string;
  explicacion?: string;
  created_at: string;
  updated_at: string;
}

export interface Puntuacion {
  id: string;
  usuario_id?: string;
  juego: string;
  puntuacion: number;
  tiempo_total?: number;
  respuestas_correctas: number;
  respuestas_totales: number;
  dificultad?: string;
  modo_tiempo?: string;
  completado?: boolean;
  created_at: string;
}