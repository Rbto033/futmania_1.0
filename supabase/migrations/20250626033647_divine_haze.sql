/*
  # Enhanced Mini-Games Features

  1. Database Changes
    - Add difficulty levels to all game tables
    - Add daily attempts tracking table
    - Add game modes and timing options
    - Update existing data with difficulty levels

  2. New Tables
    - `intentos_diarios` (daily attempts tracking)
      - Track user attempts per game per day
      - Reset at midnight local time

  3. Security
    - Enable RLS on new tables
    - Add policies for daily attempts
*/

-- Add difficulty column to existing tables
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'selecciones' AND column_name = 'dificultad'
  ) THEN
    ALTER TABLE selecciones ADD COLUMN dificultad text DEFAULT 'medio';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'jugadores' AND column_name = 'dificultad'
  ) THEN
    ALTER TABLE jugadores ADD COLUMN dificultad text DEFAULT 'medio';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'equipos' AND column_name = 'dificultad'
  ) THEN
    ALTER TABLE equipos ADD COLUMN dificultad text DEFAULT 'medio';
  END IF;
END $$;

-- Create daily attempts tracking table
CREATE TABLE IF NOT EXISTS intentos_diarios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id uuid,
  juego text NOT NULL,
  dificultad text NOT NULL,
  modo_tiempo text, -- '40s', '60s', '90s', 'sin_limite'
  fecha date NOT NULL DEFAULT CURRENT_DATE,
  intentos_realizados integer DEFAULT 0,
  mejor_puntuacion integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(usuario_id, juego, dificultad, modo_tiempo, fecha)
);

-- Add game mode and timing columns to puntuaciones
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'puntuaciones' AND column_name = 'dificultad'
  ) THEN
    ALTER TABLE puntuaciones ADD COLUMN dificultad text DEFAULT 'medio';
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'puntuaciones' AND column_name = 'modo_tiempo'
  ) THEN
    ALTER TABLE puntuaciones ADD COLUMN modo_tiempo text;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'puntuaciones' AND column_name = 'completado'
  ) THEN
    ALTER TABLE puntuaciones ADD COLUMN completado boolean DEFAULT false;
  END IF;
END $$;

-- Enable RLS on new table
ALTER TABLE intentos_diarios ENABLE ROW LEVEL SECURITY;

-- Create policies for daily attempts
CREATE POLICY "Allow public read access on intentos_diarios"
  ON intentos_diarios
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow authenticated users to insert intentos_diarios"
  ON intentos_diarios
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Allow users to update their own intentos_diarios"
  ON intentos_diarios
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = usuario_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_intentos_diarios_usuario_fecha ON intentos_diarios(usuario_id, fecha);
CREATE INDEX IF NOT EXISTS idx_intentos_diarios_juego_dificultad ON intentos_diarios(juego, dificultad);
CREATE INDEX IF NOT EXISTS idx_puntuaciones_dificultad ON puntuaciones(dificultad);

-- Update existing data with difficulty levels
UPDATE selecciones SET dificultad = 'facil' WHERE nombre = 'Argentina';
UPDATE jugadores SET dificultad = 'medio' WHERE nombre IN ('Lionel Messi', 'Cristiano Ronaldo');
UPDATE equipos SET dificultad = 'facil' WHERE nombre IN ('Real Madrid', 'Barcelona');

-- Add more sample data with different difficulty levels
INSERT INTO selecciones (
  nombre,
  respuestas_correctas,
  continente,
  copas_mundo,
  ranking_fifa,
  confederacion,
  bandera_emoji,
  dificultad
) VALUES
(
  'Brasil',
  ARRAY['brasil', 'Brazil', 'BRASIL', 'BRAZIL', 'bra', 'BRA'],
  'América del Sur',
  5,
  1,
  'CONMEBOL',
  '🇧🇷',
  'facil'
),
(
  'Islas Feroe',
  ARRAY['islas feroe', 'Islas Feroe', 'ISLAS FEROE', 'feroe', 'Feroe', 'faroe islands', 'Faroe Islands'],
  'Europa',
  0,
  117,
  'UEFA',
  '🇫🇴',
  'dificil'
) ON CONFLICT DO NOTHING;

-- Add more quiz questions with different difficulties
INSERT INTO quiz_preguntas (pregunta, opciones, respuesta_correcta, categoria, dificultad, explicacion) VALUES
('¿Cuál es la selección con más Copas del Mundo?', ARRAY['Argentina', 'Brasil', 'Alemania', 'Italia'], 1, 'mundial', 'facil', 'Brasil ha ganado 5 Copas del Mundo (1958, 1962, 1970, 1994, 2002).'),
('¿En qué año ganó España su primera Copa del Mundo?', ARRAY['2008', '2010', '2012', '2014'], 1, 'mundial', 'medio', 'España ganó su primera y única Copa del Mundo en Sudáfrica 2010.'),
('¿Cuál es el único jugador que ha ganado el Balón de Oro con tres clubes diferentes?', ARRAY['Ronaldinho', 'Kaká', 'Ronaldo Nazário', 'Luka Modrić'], 2, 'jugadores', 'dificil', 'Ronaldo Nazário ganó el Balón de Oro con PSV, Barcelona e Inter de Milán.')
ON CONFLICT DO NOTHING;