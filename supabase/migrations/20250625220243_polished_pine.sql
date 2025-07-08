/*
  # Football Mini-Games Database Schema

  1. New Tables
    - `selecciones` (national teams)
      - `id` (uuid, primary key)
      - `nombre` (text, team name)
      - `logo_url` (text, logo image URL)
      - `respuestas_correctas` (text array, accepted answers)
      - `continente` (text, continent)
      - `copas_mundo` (integer, world cups won)
      - `ranking_fifa` (integer, FIFA ranking)
      - `confederacion` (text, confederation)
      - `bandera_emoji` (text, flag emoji)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `jugadores` (players)
      - `id` (uuid, primary key)
      - `nombre` (text, player name)
      - `avatar_url` (text, player avatar URL)
      - `respuestas_correctas` (text array, accepted answers)
      - `posicion` (text, position)
      - `nacionalidad` (text, nationality)
      - `club_actual` (text, current club)
      - `fecha_nacimiento` (date, birth date)
      - `pistas` (text array, hints for guessing game)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `equipos` (teams/clubs)
      - `id` (uuid, primary key)
      - `nombre` (text, team name)
      - `logo_url` (text, logo image URL)
      - `respuestas_correctas` (text array, accepted answers)
      - `pais` (text, country)
      - `liga` (text, league)
      - `fundado` (integer, founded year)
      - `colores` (text array, team colors)
      - `estadio` (text, stadium name)
      - `emoji` (text, team emoji)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `quiz_preguntas` (quiz questions)
      - `id` (uuid, primary key)
      - `pregunta` (text, question)
      - `opciones` (text array, answer options)
      - `respuesta_correcta` (integer, correct answer index)
      - `categoria` (text, question category)
      - `dificultad` (text, difficulty level)
      - `explicacion` (text, explanation of answer)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

    - `puntuaciones` (scores/leaderboard)
      - `id` (uuid, primary key)
      - `usuario_id` (uuid, user ID)
      - `juego` (text, game type)
      - `puntuacion` (integer, score)
      - `tiempo_total` (integer, total time in seconds)
      - `respuestas_correctas` (integer, correct answers)
      - `respuestas_totales` (integer, total answers)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - Add policies for authenticated users to insert scores
*/

-- Create selecciones table
CREATE TABLE IF NOT EXISTS selecciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  logo_url text,
  respuestas_correctas text[] NOT NULL DEFAULT '{}',
  continente text,
  copas_mundo integer DEFAULT 0,
  ranking_fifa integer,
  confederacion text,
  bandera_emoji text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create jugadores table
CREATE TABLE IF NOT EXISTS jugadores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  avatar_url text,
  respuestas_correctas text[] NOT NULL DEFAULT '{}',
  posicion text,
  nacionalidad text,
  club_actual text,
  fecha_nacimiento date,
  pistas text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create equipos table
CREATE TABLE IF NOT EXISTS equipos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  logo_url text,
  respuestas_correctas text[] NOT NULL DEFAULT '{}',
  pais text,
  liga text,
  fundado integer,
  colores text[] DEFAULT '{}',
  estadio text,
  emoji text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create quiz_preguntas table
CREATE TABLE IF NOT EXISTS quiz_preguntas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pregunta text NOT NULL,
  opciones text[] NOT NULL DEFAULT '{}',
  respuesta_correcta integer NOT NULL,
  categoria text DEFAULT 'general',
  dificultad text DEFAULT 'medio',
  explicacion text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create puntuaciones table
CREATE TABLE IF NOT EXISTS puntuaciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id uuid,
  juego text NOT NULL,
  puntuacion integer NOT NULL DEFAULT 0,
  tiempo_total integer,
  respuestas_correctas integer DEFAULT 0,
  respuestas_totales integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE selecciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE jugadores ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipos ENABLE ROW LEVEL SECURITY;
ALTER TABLE quiz_preguntas ENABLE ROW LEVEL SECURITY;
ALTER TABLE puntuaciones ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access on selecciones"
  ON selecciones
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access on jugadores"
  ON jugadores
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access on equipos"
  ON equipos
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access on quiz_preguntas"
  ON quiz_preguntas
  FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Allow public read access on puntuaciones"
  ON puntuaciones
  FOR SELECT
  TO public
  USING (true);

-- Create policies for authenticated users to insert scores
CREATE POLICY "Allow authenticated users to insert puntuaciones"
  ON puntuaciones
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Create policies for authenticated users to update their own scores
CREATE POLICY "Allow users to update their own puntuaciones"
  ON puntuaciones
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = usuario_id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_selecciones_nombre ON selecciones(nombre);
CREATE INDEX IF NOT EXISTS idx_jugadores_nombre ON jugadores(nombre);
CREATE INDEX IF NOT EXISTS idx_equipos_nombre ON equipos(nombre);
CREATE INDEX IF NOT EXISTS idx_quiz_categoria ON quiz_preguntas(categoria);
CREATE INDEX IF NOT EXISTS idx_puntuaciones_juego ON puntuaciones(juego);
CREATE INDEX IF NOT EXISTS idx_puntuaciones_usuario ON puntuaciones(usuario_id);

-- Insert sample data for Argentina
INSERT INTO selecciones (
  nombre,
  logo_url,
  respuestas_correctas,
  continente,
  copas_mundo,
  ranking_fifa,
  confederacion,
  bandera_emoji
) VALUES (
  'Argentina',
  'https://sxrxqrafhuhxbewictre.supabase.co/storage/v1/object/sign/selecciones-logos/Asociaci3Ftbol_Argentino_2022.webp?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8zMjc3ZDY2Ny1mZDc4LTQ3OGYtYmMzMS1hYmJmZWNhYjZhMDUiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzZWxlY2Npb25lcy1sb2dvcy9Bc29jaWFjaTNGdGJvbF9BcmdlbnRpbm9fMjAyMi53ZWJwIiwiaWF0IjoxNzUwODg4Nzg3LCJleHAiOjI2OTY5Njg3ODd9.2axTxTl4Z1D3Jt-39mXEi33KNIbRzhm47vm83zx3Ck0',
  ARRAY['argentina', 'Argentina', 'ARGENTINA', 'arg', 'ARG'],
  'América del Sur',
  3,
  2,
  'CONMEBOL',
  '🇦🇷'
) ON CONFLICT DO NOTHING;

-- Insert sample quiz questions
INSERT INTO quiz_preguntas (pregunta, opciones, respuesta_correcta, categoria, dificultad) VALUES
('¿Cuál es el único país que ha ganado la Copa del Mundo en cinco ocasiones?', ARRAY['Argentina', 'Brasil', 'Alemania', 'Italia'], 1, 'mundial', 'medio'),
('¿En qué año se celebró el primer Mundial de Fútbol?', ARRAY['1928', '1930', '1932', '1934'], 1, 'mundial', 'medio'),
('¿Cuál es el máximo goleador en la historia de los Mundiales?', ARRAY['Pelé', 'Miroslav Klose', 'Diego Maradona', 'Cristiano Ronaldo'], 1, 'mundial', 'difícil'),
('¿Qué equipo ha ganado más veces la Champions League/Copa de Europa?', ARRAY['Barcelona', 'Milan', 'Real Madrid', 'Bayern Munich'], 2, 'clubes', 'medio'),
('¿En qué estadio se jugó la final de la Copa del Mundo 2018?', ARRAY['Estadio Olímpico Luzhniki', 'Estadio Krestovsky', 'Estadio Mordovia Arena', 'Estadio Fisht'], 0, 'mundial', 'difícil')
ON CONFLICT DO NOTHING;

-- Insert sample players
INSERT INTO jugadores (
  nombre,
  respuestas_correctas,
  posicion,
  nacionalidad,
  club_actual,
  fecha_nacimiento,
  pistas
) VALUES
(
  'Lionel Messi',
  ARRAY['lionel messi', 'Lionel Messi', 'LIONEL MESSI', 'messi', 'Messi', 'MESSI', 'leo messi', 'Leo Messi'],
  'Delantero',
  'Argentina',
  'Inter Miami',
  '1987-06-24',
  ARRAY[
    'Nació en Argentina en 1987',
    'Ha ganado 8 Balones de Oro',
    'Jugó la mayor parte de su carrera en Barcelona',
    'Ganó la Copa del Mundo con Argentina en 2022',
    'Actualmente juega en Inter Miami'
  ]
),
(
  'Cristiano Ronaldo',
  ARRAY['cristiano ronaldo', 'Cristiano Ronaldo', 'CRISTIANO RONALDO', 'ronaldo', 'Ronaldo', 'RONALDO', 'cr7', 'CR7'],
  'Delantero',
  'Portugal',
  'Al Nassr',
  '1985-02-05',
  ARRAY[
    'Nació en Portugal en 1985',
    'Ha jugado en Manchester United, Real Madrid y Juventus',
    'Es el máximo goleador en la historia del fútbol profesional',
    'Ha ganado 5 Balones de Oro',
    'Actualmente juega en Al Nassr de Arabia Saudí'
  ]
)
ON CONFLICT DO NOTHING;

-- Insert sample teams
INSERT INTO equipos (
  nombre,
  respuestas_correctas,
  pais,
  liga,
  fundado,
  colores,
  estadio,
  emoji
) VALUES
(
  'Real Madrid',
  ARRAY['real madrid', 'Real Madrid', 'REAL MADRID', 'madrid', 'Madrid', 'MADRID'],
  'España',
  'La Liga',
  1902,
  ARRAY['Blanco'],
  'Santiago Bernabéu',
  '👑'
),
(
  'Barcelona',
  ARRAY['barcelona', 'Barcelona', 'BARCELONA', 'barça', 'Barça', 'BARÇA', 'barca', 'Barca', 'BARCA', 'fc barcelona', 'FC Barcelona'],
  'España',
  'La Liga',
  1899,
  ARRAY['Azul', 'Granate'],
  'Camp Nou',
  '🔵'
)
ON CONFLICT DO NOTHING;