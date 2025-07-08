/*
  # Add player statistics columns for comparison game

  1. Changes
    - Add statistics columns to jugadores table
    - Add sample data for existing players

  2. New Columns
    - goles (integer) - Goals scored
    - partidos_jugados (integer) - Matches played  
    - asistencias (integer) - Assists
    - valor_actual (integer) - Current market value in millions
*/

-- Add statistics columns to jugadores table
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'jugadores' AND column_name = 'goles'
  ) THEN
    ALTER TABLE jugadores ADD COLUMN goles integer DEFAULT 0;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'jugadores' AND column_name = 'partidos_jugados'
  ) THEN
    ALTER TABLE jugadores ADD COLUMN partidos_jugados integer DEFAULT 0;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'jugadores' AND column_name = 'asistencias'
  ) THEN
    ALTER TABLE jugadores ADD COLUMN asistencias integer DEFAULT 0;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'jugadores' AND column_name = 'valor_actual'
  ) THEN
    ALTER TABLE jugadores ADD COLUMN valor_actual integer DEFAULT 0;
  END IF;
END $$;

-- Update existing players with realistic statistics
UPDATE jugadores SET 
  goles = 850, 
  partidos_jugados = 1080, 
  asistencias = 380, 
  valor_actual = 50 
WHERE nombre = 'Lionel Messi';

UPDATE jugadores SET 
  goles = 900, 
  partidos_jugados = 1200, 
  asistencias = 250, 
  valor_actual = 45 
WHERE nombre = 'Cristiano Ronaldo';

UPDATE jugadores SET 
  goles = 400, 
  partidos_jugados = 650, 
  asistencias = 280, 
  valor_actual = 80 
WHERE nombre = 'Neymar Jr.';

UPDATE jugadores SET 
  goles = 300, 
  partidos_jugados = 350, 
  asistencias = 120, 
  valor_actual = 180 
WHERE nombre = 'Kylian Mbappé';

UPDATE jugadores SET 
  goles = 250, 
  partidos_jugados = 280, 
  asistencias = 80, 
  valor_actual = 170 
WHERE nombre = 'Erling Haaland';

UPDATE jugadores SET 
  goles = 350, 
  partidos_jugados = 700, 
  asistencias = 150, 
  valor_actual = 60 
WHERE nombre = 'Karim Benzema';

UPDATE jugadores SET 
  goles = 200, 
  partidos_jugados = 550, 
  asistencias = 180, 
  valor_actual = 70 
WHERE nombre = 'Sadio Mané';

UPDATE jugadores SET 
  goles = 180, 
  partidos_jugados = 400, 
  asistencias = 90, 
  valor_actual = 120 
WHERE nombre = 'Vinicius Jr.';

UPDATE jugadores SET 
  goles = 280, 
  partidos_jugados = 450, 
  asistencias = 70, 
  valor_actual = 100 
WHERE nombre = 'Harry Kane';

UPDATE jugadores SET 
  goles = 90, 
  partidos_jugados = 450, 
  asistencias = 200, 
  valor_actual = 90 
WHERE nombre = 'Kevin De Bruyne';

UPDATE jugadores SET 
  goles = 40, 
  partidos_jugados = 350, 
  asistencias = 20, 
  valor_actual = 80 
WHERE nombre = 'Virgil van Dijk';

UPDATE jugadores SET 
  goles = 80, 
  partidos_jugados = 550, 
  asistencias = 180, 
  valor_actual = 40 
WHERE nombre = 'Luka Modrić';

UPDATE jugadores SET 
  goles = 350, 
  partidos_jugados = 600, 
  asistencias = 120, 
  valor_actual = 50 
WHERE nombre = 'Robert Lewandowski';

UPDATE jugadores SET 
  goles = 200, 
  partidos_jugados = 400, 
  asistencias = 100, 
  valor_actual = 70 
WHERE nombre = 'Mohamed Salah';

UPDATE jugadores SET 
  goles = 20, 
  partidos_jugados = 150, 
  asistencias = 40, 
  valor_actual = 100 
WHERE nombre = 'Pedri';

UPDATE jugadores SET 
  goles = 30, 
  partidos_jugados = 180, 
  asistencias = 50, 
  valor_actual = 120 
WHERE nombre = 'Jamal Musiala';

UPDATE jugadores SET 
  goles = 15, 
  partidos_jugados = 120, 
  asistencias = 30, 
  valor_actual = 90 
WHERE nombre = 'Gavi';

UPDATE jugadores SET 
  goles = 25, 
  partidos_jugados = 200, 
  asistencias = 60, 
  valor_actual = 150 
WHERE nombre = 'Jude Bellingham';