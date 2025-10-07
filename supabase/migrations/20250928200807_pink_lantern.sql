/*
  # Create all FutMania game tables

  1. New Tables
    - `quiz_preguntas` - Quiz questions with options and correct answers
    - `jugadores` - Current players with stats and hints
    - `jugadores_retro` - Retired/legendary players
    - `equipos` - Football teams with logos and info
    - `selecciones` - National teams with flags and stats
    - `estadios` - Football stadiums with images and details
    - `wordle_jugadores` - Players for Wordle game
    - `wordle_equipos` - Teams for Wordle game
    - `puntuaciones` - Game scores (optional, for future use)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - No authentication required for game data

  3. Sample Data
    - Include sample data for immediate functionality
    - Covers all difficulty levels
    - Spanish language content
*/

-- Quiz Questions Table
CREATE TABLE IF NOT EXISTS quiz_preguntas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pregunta text NOT NULL,
  opciones text[] NOT NULL,
  respuesta_correcta integer NOT NULL,
  categoria text DEFAULT 'general',
  dificultad text DEFAULT 'medio' CHECK (dificultad IN ('facil', 'medio', 'dificil')),
  explicacion text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Current Players Table
CREATE TABLE IF NOT EXISTS jugadores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  avatar_url text,
  respuestas_correctas text[] NOT NULL,
  posicion text,
  nacionalidad text,
  club_actual text,
  fecha_nacimiento date,
  pistas text[] NOT NULL,
  dificultad text DEFAULT 'medio' CHECK (dificultad IN ('facil', 'medio', 'dificil')),
  goles integer DEFAULT 0,
  partidos_jugados integer DEFAULT 0,
  asistencias integer DEFAULT 0,
  valor_actual numeric DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Retro/Legendary Players Table
CREATE TABLE IF NOT EXISTS jugadores_retro (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  avatar_url text,
  respuestas_correctas text[] NOT NULL,
  posicion text,
  nacionalidad text,
  epoca text,
  equipos_historicos text[],
  logros text[],
  pistas text[] NOT NULL,
  dificultad text DEFAULT 'medio' CHECK (dificultad IN ('facil', 'medio', 'dificil')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Teams Table
CREATE TABLE IF NOT EXISTS equipos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  logo_url text,
  respuestas_correctas text[] NOT NULL,
  pais text,
  liga text,
  fundado integer,
  colores text[] DEFAULT '{}',
  estadio text,
  emoji text,
  dificultad text DEFAULT 'medio' CHECK (dificultad IN ('facil', 'medio', 'dificil')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- National Teams Table
CREATE TABLE IF NOT EXISTS selecciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  logo_url text,
  respuestas_correctas text[] NOT NULL,
  continente text,
  copas_mundo integer DEFAULT 0,
  ranking_fifa integer,
  confederacion text,
  bandera_emoji text,
  dificultad text DEFAULT 'medio' CHECK (dificultad IN ('facil', 'medio', 'dificil')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Stadiums Table
CREATE TABLE IF NOT EXISTS estadios (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre text NOT NULL,
  imagen_url text,
  respuestas_correctas text[] NOT NULL,
  ciudad text,
  pais text,
  capacidad integer,
  equipo_local text,
  inaugurado integer,
  dificultad text DEFAULT 'medio' CHECK (dificultad IN ('facil', 'medio', 'dificil')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Wordle Players Table
CREATE TABLE IF NOT EXISTS wordle_jugadores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  jugador_nombre text NOT NULL,
  pistas text[] NOT NULL,
  dificultad text DEFAULT 'medio' CHECK (dificultad IN ('facil', 'medio', 'dificil')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Wordle Teams Table
CREATE TABLE IF NOT EXISTS wordle_equipos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipo_nombre text NOT NULL,
  pistas text[] NOT NULL,
  dificultad text DEFAULT 'medio' CHECK (dificultad IN ('facil', 'medio', 'dificil')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Scores Table (optional, for future leaderboards)
CREATE TABLE IF NOT EXISTS puntuaciones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_id uuid,
  juego text NOT NULL,
  puntuacion integer NOT NULL DEFAULT 0,
  tiempo_total integer,
  respuestas_correctas integer NOT NULL DEFAULT 0,
  respuestas_totales integer NOT NULL DEFAULT 0,
  dificultad text,
  modo_tiempo text,
  completado boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE quiz_preguntas ENABLE ROW LEVEL SECURITY;
ALTER TABLE jugadores ENABLE ROW LEVEL SECURITY;
ALTER TABLE jugadores_retro ENABLE ROW LEVEL SECURITY;
ALTER TABLE equipos ENABLE ROW LEVEL SECURITY;
ALTER TABLE selecciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE estadios ENABLE ROW LEVEL SECURITY;
ALTER TABLE wordle_jugadores ENABLE ROW LEVEL SECURITY;
ALTER TABLE wordle_equipos ENABLE ROW LEVEL SECURITY;
ALTER TABLE puntuaciones ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (no authentication required)
CREATE POLICY "Public read access for quiz_preguntas"
  ON quiz_preguntas FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for jugadores"
  ON jugadores FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for jugadores_retro"
  ON jugadores_retro FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for equipos"
  ON equipos FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for selecciones"
  ON selecciones FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for estadios"
  ON estadios FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for wordle_jugadores"
  ON wordle_jugadores FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for wordle_equipos"
  ON wordle_equipos FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Public read access for puntuaciones"
  ON puntuaciones FOR SELECT
  TO anon, authenticated
  USING (true);

-- Insert sample data for immediate functionality

-- Quiz Questions
INSERT INTO quiz_preguntas (pregunta, opciones, respuesta_correcta, categoria, dificultad, explicacion) VALUES
('¿Cuántos jugadores tiene un equipo de fútbol en el campo?', ARRAY['10', '11', '12', '9'], 1, 'reglas', 'facil', 'Un equipo de fútbol tiene 11 jugadores en el campo: 10 jugadores de campo y 1 portero.'),
('¿En qué año se celebró el primer Mundial de Fútbol?', ARRAY['1928', '1930', '1932', '1934'], 1, 'historia', 'medio', 'El primer Mundial de Fútbol se celebró en Uruguay en 1930.'),
('¿Quién es el máximo goleador en la historia de los Mundiales?', ARRAY['Pelé', 'Maradona', 'Miroslav Klose', 'Ronaldo'], 2, 'records', 'dificil', 'Miroslav Klose de Alemania es el máximo goleador en Mundiales con 16 goles.'),
('¿Cuánto dura un partido de fútbol?', ARRAY['80 minutos', '90 minutos', '100 minutos', '120 minutos'], 1, 'reglas', 'facil', 'Un partido de fútbol dura 90 minutos divididos en dos tiempos de 45 minutos cada uno.'),
('¿Qué país ha ganado más Copas del Mundo?', ARRAY['Argentina', 'Alemania', 'Brasil', 'Italia'], 2, 'historia', 'medio', 'Brasil ha ganado 5 Copas del Mundo (1958, 1962, 1970, 1994, 2002).');

-- Current Players
INSERT INTO jugadores (nombre, respuestas_correctas, posicion, nacionalidad, club_actual, pistas, dificultad, goles, partidos_jugados, asistencias, valor_actual) VALUES
('Lionel Messi', ARRAY['messi', 'lionel messi', 'leo messi'], 'Delantero', 'Argentina', 'Inter Miami', ARRAY['Es argentino y considerado uno de los mejores de todos los tiempos', 'Ha ganado 8 Balones de Oro', 'Jugó la mayor parte de su carrera en el Barcelona', 'Ganó la Copa del Mundo con Argentina en 2022'], 'facil', 800, 1000, 350, 50),
('Cristiano Ronaldo', ARRAY['cristiano', 'ronaldo', 'cristiano ronaldo', 'cr7'], 'Delantero', 'Portugal', 'Al Nassr', ARRAY['Es portugués y uno de los máximos goleadores de la historia', 'Ha ganado 5 Balones de Oro', 'Jugó en Manchester United, Real Madrid y Juventus', 'Es conocido como CR7'], 'facil', 850, 1100, 250, 25),
('Kylian Mbappé', ARRAY['mbappe', 'kylian mbappe', 'mbappé'], 'Delantero', 'Francia', 'Paris Saint-Germain', ARRAY['Es francés y uno de los jugadores más rápidos del mundo', 'Ganó la Copa del Mundo con Francia en 2018', 'Juega en el Paris Saint-Germain', 'Es conocido por su velocidad excepcional'], 'medio', 250, 300, 100, 180),
('Erling Haaland', ARRAY['haaland', 'erling haaland'], 'Delantero', 'Noruega', 'Manchester City', ARRAY['Es noruego y un goleador nato', 'Juega en el Manchester City', 'Es hijo del ex-futbolista Alf-Inge Haaland', 'Es conocido por su físico imponente y definición'], 'medio', 200, 250, 50, 150);

-- Retro Players
INSERT INTO jugadores_retro (nombre, avatar_url, respuestas_correctas, posicion, nacionalidad, epoca, equipos_historicos, logros, pistas, dificultad) VALUES
('Pelé', NULL, ARRAY['pele', 'pelé', 'edson'], 'Delantero', 'Brasil', '1950-1970', ARRAY['Santos', 'New York Cosmos'], ARRAY['3 Copas del Mundo', 'Más de 1000 goles'], ARRAY['Brasileño, considerado el Rey del Fútbol', 'Ganó 3 Copas del Mundo con Brasil', 'Jugó la mayor parte de su carrera en Santos', 'Es el único jugador en ganar 3 Mundiales'], 'facil'),
('Diego Maradona', NULL, ARRAY['maradona', 'diego maradona', 'diego'], 'Mediocampista', 'Argentina', '1970-1990', ARRAY['Boca Juniors', 'Barcelona', 'Napoli'], ARRAY['Copa del Mundo 1986', 'Dos títulos con Napoli'], ARRAY['Argentino, leyenda del fútbol mundial', 'Ganó la Copa del Mundo de 1986 con Argentina', 'Famoso por la "Mano de Dios" y el "Gol del Siglo"', 'Jugó en Boca Juniors, Barcelona y Napoli'], 'facil'),
('Johan Cruyff', NULL, ARRAY['cruyff', 'johan cruyff'], 'Mediocampista', 'Países Bajos', '1960-1980', ARRAY['Ajax', 'Barcelona'], ARRAY['3 Balones de Oro', 'Creador del fútbol total'], ARRAY['Holandés, revolucionó el fútbol con el "fútbol total"', 'Ganó 3 Balones de Oro consecutivos', 'Jugó en Ajax y Barcelona', 'Fue entrenador exitoso del Barcelona'], 'dificil');

-- Teams
INSERT INTO equipos (nombre, respuestas_correctas, pais, liga, fundado, colores, estadio, emoji, dificultad) VALUES
('Real Madrid', ARRAY['real madrid', 'madrid'], 'España', 'La Liga', 1902, ARRAY['Blanco'], 'Santiago Bernabéu', '👑', 'facil'),
('FC Barcelona', ARRAY['barcelona', 'barça', 'barca', 'fc barcelona'], 'España', 'La Liga', 1899, ARRAY['Azul', 'Granate'], 'Camp Nou', '🔵', 'facil'),
('Manchester United', ARRAY['manchester united', 'united', 'man united'], 'Inglaterra', 'Premier League', 1878, ARRAY['Rojo'], 'Old Trafford', '🔴', 'medio'),
('Bayern Munich', ARRAY['bayern', 'bayern munich', 'bayern múnich'], 'Alemania', 'Bundesliga', 1900, ARRAY['Rojo', 'Blanco'], 'Allianz Arena', '🔴', 'medio');

-- National Teams
INSERT INTO selecciones (nombre, respuestas_correctas, continente, copas_mundo, ranking_fifa, confederacion, bandera_emoji, dificultad) VALUES
('Brasil', ARRAY['brasil', 'brazil'], 'América del Sur', 5, 1, 'CONMEBOL', '🇧🇷', 'facil'),
('Argentina', ARRAY['argentina'], 'América del Sur', 3, 2, 'CONMEBOL', '🇦🇷', 'facil'),
('Alemania', ARRAY['alemania', 'germany'], 'Europa', 4, 3, 'UEFA', '🇩🇪', 'medio'),
('Francia', ARRAY['francia', 'france'], 'Europa', 2, 4, 'UEFA', '🇫🇷', 'medio');

-- Stadiums
INSERT INTO estadios (nombre, respuestas_correctas, ciudad, pais, capacidad, equipo_local, inaugurado, dificultad) VALUES
('Camp Nou', ARRAY['camp nou'], 'Barcelona', 'España', 99354, 'FC Barcelona', 1957, 'facil'),
('Santiago Bernabéu', ARRAY['santiago bernabeu', 'bernabeu'], 'Madrid', 'España', 81044, 'Real Madrid', 1947, 'facil'),
('Old Trafford', ARRAY['old trafford'], 'Manchester', 'Inglaterra', 74879, 'Manchester United', 1910, 'medio'),
('Allianz Arena', ARRAY['allianz arena'], 'Múnich', 'Alemania', 75000, 'Bayern Munich', 2005, 'medio');

-- Wordle Players
INSERT INTO wordle_jugadores (jugador_nombre, pistas, dificultad) VALUES
('MESSI', ARRAY['Argentino, 8 Balones de Oro, jugó en Barcelona'], 'facil'),
('RONALDO', ARRAY['Portugués, CR7, jugó en Real Madrid'], 'facil'),
('MBAPPE', ARRAY['Francés, muy rápido, juega en PSG'], 'medio'),
('HAALAND', ARRAY['Noruego, goleador, juega en Manchester City'], 'medio'),
('PELE', ARRAY['Brasileño, Rey del Fútbol, 3 Mundiales'], 'dificil');

-- Wordle Teams
INSERT INTO wordle_equipos (equipo_nombre, pistas, dificultad) VALUES
('MADRID', ARRAY['Equipo español, juega de blanco, Santiago Bernabéu'], 'facil'),
('BARCELONA', ARRAY['Equipo catalán, azul y granate, Camp Nou'], 'facil'),
('UNITED', ARRAY['Equipo inglés, juega de rojo, Old Trafford'], 'medio'),
('BAYERN', ARRAY['Equipo alemán, de Múnich, Allianz Arena'], 'medio'),
('JUVENTUS', ARRAY['Equipo italiano, de Turín, blanco y negro'], 'dificil');