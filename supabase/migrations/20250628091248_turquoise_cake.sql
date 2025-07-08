/*
  # Create estadios table for stadium guessing game

  1. New Tables
    - `estadios`
      - `id` (uuid, primary key)
      - `nombre` (text, not null) - Stadium name
      - `imagen_url` (text, nullable) - Stadium image URL
      - `respuestas_correctas` (text[], not null) - Correct answer variations
      - `ciudad` (text, nullable) - City where stadium is located
      - `pais` (text, nullable) - Country where stadium is located
      - `capacidad` (integer, nullable) - Stadium capacity
      - `equipo_local` (text, nullable) - Home team
      - `inaugurado` (integer, nullable) - Year inaugurated
      - `dificultad` (text, default 'medio') - Difficulty level
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on `estadios` table
    - Add policy for public read access
*/

CREATE TABLE IF NOT EXISTS estadios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  imagen_url text,
  respuestas_correctas text[] NOT NULL DEFAULT '{}',
  ciudad text,
  pais text,
  capacidad integer,
  equipo_local text,
  inaugurado integer,
  dificultad text DEFAULT 'medio',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE estadios ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access on estadios"
  ON estadios
  FOR SELECT
  TO public
  USING (true);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_estadios_nombre ON estadios (nombre);
CREATE INDEX IF NOT EXISTS idx_estadios_dificultad ON estadios (dificultad);

-- Insert sample data
INSERT INTO estadios (nombre, respuestas_correctas, ciudad, pais, capacidad, equipo_local, inaugurado, dificultad) VALUES
-- Fácil
('Santiago Bernabéu', ARRAY['santiago bernabeu', 'bernabeu', 'santiago bernabéu'], 'Madrid', 'España', 81044, 'Real Madrid', 1947, 'facil'),
('Camp Nou', ARRAY['camp nou', 'nou camp'], 'Barcelona', 'España', 99354, 'FC Barcelona', 1957, 'facil'),
('Old Trafford', ARRAY['old trafford', 'teatro de los sueños'], 'Manchester', 'Inglaterra', 74879, 'Manchester United', 1910, 'facil'),
('Anfield', ARRAY['anfield'], 'Liverpool', 'Inglaterra', 53394, 'Liverpool FC', 1884, 'facil'),
('San Siro', ARRAY['san siro', 'giuseppe meazza'], 'Milán', 'Italia', 75923, 'AC Milan / Inter Milan', 1926, 'facil'),

-- Medio
('Allianz Arena', ARRAY['allianz arena'], 'Múnich', 'Alemania', 75000, 'Bayern Munich', 2005, 'medio'),
('Wembley', ARRAY['wembley', 'nuevo wembley'], 'Londres', 'Inglaterra', 90000, 'Inglaterra', 2007, 'medio'),
('Maracaná', ARRAY['maracana', 'maracaná'], 'Río de Janeiro', 'Brasil', 78838, 'Flamengo / Fluminense', 1950, 'medio'),
('Estadio Azteca', ARRAY['azteca', 'estadio azteca'], 'Ciudad de México', 'México', 87523, 'Club América', 1966, 'medio'),
('Signal Iduna Park', ARRAY['signal iduna park', 'westfalenstadion'], 'Dortmund', 'Alemania', 81365, 'Borussia Dortmund', 1974, 'medio'),

-- Difícil
('Parc des Princes', ARRAY['parc des princes'], 'París', 'Francia', 47929, 'Paris Saint-Germain', 1972, 'dificil'),
('Stamford Bridge', ARRAY['stamford bridge'], 'Londres', 'Inglaterra', 40834, 'Chelsea FC', 1877, 'dificil'),
('Goodison Park', ARRAY['goodison park'], 'Liverpool', 'Inglaterra', 39414, 'Everton FC', 1892, 'dificil'),
('Villa Park', ARRAY['villa park'], 'Birmingham', 'Inglaterra', 42682, 'Aston Villa', 1897, 'dificil'),
('Estadio da Luz', ARRAY['estadio da luz', 'da luz'], 'Lisboa', 'Portugal', 64642, 'SL Benfica', 2003, 'dificil');