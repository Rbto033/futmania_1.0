/*
  # Create jugadores_retro table for retro player guessing game

  1. New Tables
    - `jugadores_retro`
      - `id` (uuid, primary key)
      - `nombre` (text, not null) - Player name
      - `avatar_url` (text, nullable) - Player image URL
      - `respuestas_correctas` (text[], not null) - Correct answer variations
      - `posicion` (text, nullable) - Player position
      - `nacionalidad` (text, nullable) - Player nationality
      - `epoca` (text, nullable) - Era when player was active
      - `equipos_historicos` (text[], nullable) - Historical teams
      - `logros` (text[], nullable) - Major achievements
      - `pistas` (text[], not null) - Hints for guessing
      - `dificultad` (text, default 'medio') - Difficulty level
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `jugadores_retro` table
    - Add policy for public read access
*/

CREATE TABLE IF NOT EXISTS jugadores_retro (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  avatar_url text,
  respuestas_correctas text[] NOT NULL DEFAULT '{}',
  posicion text,
  nacionalidad text,
  epoca text,
  equipos_historicos text[] DEFAULT '{}',
  logros text[] DEFAULT '{}',
  pistas text[] NOT NULL DEFAULT '{}',
  dificultad text DEFAULT 'medio',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE jugadores_retro ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on jugadores_retro"
  ON jugadores_retro
  FOR SELECT
  TO public
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_jugadores_retro_nombre ON jugadores_retro (nombre);
CREATE INDEX IF NOT EXISTS idx_jugadores_retro_dificultad ON jugadores_retro (dificultad);

-- Insert sample data
INSERT INTO jugadores_retro (nombre, avatar_url, respuestas_correctas, posicion, nacionalidad, epoca, equipos_historicos, logros, pistas, dificultad) VALUES
-- Fácil
('Pelé', NULL, ARRAY['pele', 'pelé', 'edson arantes'], 'Delantero', 'Brasil', '1950s-1970s', ARRAY['Santos', 'New York Cosmos'], ARRAY['3 Copas del Mundo', 'Más de 1000 goles'], ARRAY['Considerado el mejor jugador de todos los tiempos', 'Ganó 3 Copas del Mundo con Brasil', 'Jugó la mayor parte de su carrera en Santos', 'Apodado "O Rei" (El Rey)'], 'facil'),
('Diego Maradona', NULL, ARRAY['maradona', 'diego maradona', 'diego'], 'Mediocampista', 'Argentina', '1970s-1990s', ARRAY['Boca Juniors', 'Barcelona', 'Napoli'], ARRAY['Copa del Mundo 1986', '2 Scudetti con Napoli'], ARRAY['Famoso por la "Mano de Dios"', 'Llevó a Argentina al Mundial 1986', 'Ídolo en Napoli', 'Considerado uno de los mejores de la historia'], 'facil'),
('Johan Cruyff', NULL, ARRAY['cruyff', 'johan cruyff', 'cruijff'], 'Mediocampista', 'Países Bajos', '1960s-1980s', ARRAY['Ajax', 'Barcelona', 'Los Angeles Aztecs'], ARRAY['3 Balones de Oro', 'Pionero del fútbol total'], ARRAY['Revolucionó el fútbol con el "fútbol total"', 'Ganó 3 Balones de Oro consecutivos', 'Leyenda del Ajax y Barcelona', 'Famoso por el "regate de Cruyff"'], 'facil'),

-- Medio
('Franz Beckenbauer', NULL, ARRAY['beckenbauer', 'franz beckenbauer', 'kaiser'], 'Defensa/Libero', 'Alemania', '1960s-1980s', ARRAY['Bayern Munich', 'New York Cosmos'], ARRAY['Copa del Mundo 1974', '2 Balones de Oro'], ARRAY['Apodado "Der Kaiser"', 'Revolucionó la posición de libero', 'Capitán de Alemania en el Mundial 1974', 'Único en ganar el Mundial como jugador y entrenador'], 'medio'),
('Michel Platini', NULL, ARRAY['platini', 'michel platini'], 'Mediocampista', 'Francia', '1970s-1980s', ARRAY['Nancy', 'Saint-Étienne', 'Juventus'], ARRAY['3 Balones de Oro consecutivos', 'Eurocopa 1984'], ARRAY['Ganó 3 Balones de Oro consecutivos', 'Máximo goleador de la Eurocopa 1984', 'Leyenda de la Juventus', 'Famoso por sus tiros libres'], 'medio'),
('Alfredo Di Stéfano', NULL, ARRAY['di stefano', 'alfredo di stefano', 'distefano'], 'Delantero', 'Argentina/España', '1940s-1960s', ARRAY['River Plate', 'Real Madrid'], ARRAY['5 Copas de Europa consecutivas', '2 Balones de Oro'], ARRAY['Ganó 5 Copas de Europa consecutivas con el Real Madrid', 'Jugó para Argentina y España', 'Considerado el mejor jugador de la historia del Real Madrid', 'Apodado "La Saeta Rubia"'], 'medio'),

-- Difícil
('Garrincha', NULL, ARRAY['garrincha', 'mané garrincha'], 'Extremo', 'Brasil', '1950s-1960s', ARRAY['Botafogo', 'Corinthians'], ARRAY['2 Copas del Mundo', 'Mejor jugador del Mundial 1962'], ARRAY['Compañero de Pelé en la selección brasileña', 'Famoso por sus regates y velocidad', 'Nunca perdió un partido con Brasil', 'Apodado "Alegría del Pueblo"'], 'dificil'),
('Eusébio', NULL, ARRAY['eusebio', 'eusébio', 'pantera negra'], 'Delantero', 'Portugal', '1960s-1970s', ARRAY['Benfica', 'Boston Minutemen'], ARRAY['Balón de Oro 1965', 'Bota de Oro Mundial 1966'], ARRAY['Máximo goleador del Mundial 1966', 'Leyenda del Benfica', 'Apodado "La Pantera Negra"', 'Uno de los mejores delanteros de la historia'], 'dificil'),
('George Best', NULL, ARRAY['george best', 'best'], 'Extremo', 'Irlanda del Norte', '1960s-1970s', ARRAY['Manchester United', 'Los Angeles Aztecs'], ARRAY['Balón de Oro 1968', 'Copa de Europa 1968'], ARRAY['Considerado uno de los mejores regateadores', 'Leyenda del Manchester United', 'Famoso por su estilo de vida extravagante', 'Apodado "El Quinto Beatle"'], 'dificil');