/*
  # Crear tablas para Wordle de Jugadores y Equipos

  1. Nuevas Tablas
    - `wordle_jugadores`
      - `id` (uuid, primary key)
      - `jugador_nombre` (text, not null) - Nombre del jugador para adivinar
      - `pistas` (text[], not null) - Pistas para ayudar al jugador
      - `dificultad` (text, default 'medio') - Nivel de dificultad
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

    - `wordle_equipos`
      - `id` (uuid, primary key)
      - `equipo_nombre` (text, not null) - Nombre del equipo para adivinar
      - `pistas` (text[], not null) - Pistas para ayudar al jugador
      - `dificultad` (text, default 'medio') - Nivel de dificultad
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Seguridad
    - Habilitar RLS en ambas tablas
    - Agregar políticas para acceso público de lectura
*/

-- Crear tabla wordle_jugadores
CREATE TABLE IF NOT EXISTS wordle_jugadores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  jugador_nombre text NOT NULL,
  pistas text[] NOT NULL DEFAULT '{}',
  dificultad text DEFAULT 'medio',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Crear tabla wordle_equipos
CREATE TABLE IF NOT EXISTS wordle_equipos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  equipo_nombre text NOT NULL,
  pistas text[] NOT NULL DEFAULT '{}',
  dificultad text DEFAULT 'medio',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Habilitar RLS solo si no está ya habilitado
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE c.relname = 'wordle_jugadores' AND n.nspname = 'public' AND c.relrowsecurity = true
  ) THEN
    ALTER TABLE wordle_jugadores ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_class c
    JOIN pg_namespace n ON n.oid = c.relnamespace
    WHERE c.relname = 'wordle_equipos' AND n.nspname = 'public' AND c.relrowsecurity = true
  ) THEN
    ALTER TABLE wordle_equipos ENABLE ROW LEVEL SECURITY;
  END IF;
END $$;

-- Crear políticas para acceso público de lectura solo si no existen
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'wordle_jugadores' 
    AND policyname = 'Allow public read access on wordle_jugadores'
  ) THEN
    CREATE POLICY "Allow public read access on wordle_jugadores"
      ON wordle_jugadores
      FOR SELECT
      TO public
      USING (true);
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'wordle_equipos' 
    AND policyname = 'Allow public read access on wordle_equipos'
  ) THEN
    CREATE POLICY "Allow public read access on wordle_equipos"
      ON wordle_equipos
      FOR SELECT
      TO public
      USING (true);
  END IF;
END $$;

-- Crear índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS idx_wordle_jugadores_dificultad ON wordle_jugadores (dificultad);
CREATE INDEX IF NOT EXISTS idx_wordle_equipos_dificultad ON wordle_equipos (dificultad);

-- Insertar datos de ejemplo para wordle_jugadores solo si no existen
INSERT INTO wordle_jugadores (jugador_nombre, pistas, dificultad) 
SELECT * FROM (VALUES
  -- Fácil
  ('MESSI', ARRAY['Argentino, considerado uno de los mejores de todos los tiempos', 'Jugó la mayor parte de su carrera en Barcelona', 'Ganó 8 Balones de Oro', 'Campeón del mundo en 2022', 'Actualmente juega en Inter Miami'], 'facil'),
  ('RONALDO', ARRAY['Portugués, ha jugado en varios clubes top', 'Máximo goleador en la historia del fútbol', 'Ha ganado 5 Balones de Oro', 'Conocido como CR7', 'Actualmente juega en Arabia Saudí'], 'facil'),
  ('NEYMAR', ARRAY['Brasileño, extremo muy habilidoso', 'Jugó en Barcelona junto a Messi', 'Se trasladó al PSG por una cifra récord', 'Conocido por sus dribles y habilidades', 'Actualmente juega en Arabia Saudí'], 'facil'),
  ('MBAPPE', ARRAY['Francés, muy joven y rápido', 'Ganó la Copa del Mundo con Francia en 2018', 'Jugó en el PSG', 'Se unió al Real Madrid en 2024', 'Considerado el futuro del fútbol'], 'facil'),
  ('HAALAND', ARRAY['Noruego, delantero goleador', 'Muy joven pero ya una estrella', 'Jugó en el Borussia Dortmund', 'Se unió al Manchester City', 'Hijo de un ex-futbolista'], 'facil'),
  -- Medio
  ('BENZEMA', ARRAY['Francés, delantero centro', 'Leyenda del Real Madrid', 'Ganó el Balón de Oro en 2022', 'Se mudó a Arabia Saudí en 2023', 'Conocido por su técnica refinada'], 'medio'),
  ('MODRIC', ARRAY['Croata, centrocampista veterano', 'Ganó el Balón de Oro en 2018', 'Leyenda del Real Madrid', 'Capitán de Croacia', 'Subcampeón del mundo en 2018'], 'medio'),
  ('SALAH', ARRAY['Egipcio, extremo derecho', 'Juega en el Liverpool', 'Conocido como "The Egyptian King"', 'Zurdo que juega por la derecha', 'Máximo goleador de Egipto'], 'medio'),
  ('LEWANDOWSKI', ARRAY['Polaco, delantero goleador', 'Jugó muchos años en Bayern Munich', 'Se unió al Barcelona en 2022', 'Capitán de Polonia', 'Ha ganado múltiples Botas de Oro'], 'medio'),
  -- Difícil
  ('PEDRI', ARRAY['Español, centrocampista joven', 'Juega en el Barcelona', 'Ganó el Golden Boy en 2021', 'Clave en la Eurocopa 2021', 'Considerado una gran promesa'], 'dificil'),
  ('GAVI', ARRAY['Español, muy joven', 'Canterano del Barcelona', 'Ganó el Golden Boy en 2022', 'Compañero de Pedri', 'Uno de los más jóvenes en debutar con España'], 'dificil'),
  ('BELLINGHAM', ARRAY['Inglés, centrocampista joven', 'Se trasladó al Real Madrid', 'Jugó en el Borussia Dortmund', 'Internacional con Inglaterra', 'Una de las transferencias más caras de 2023'], 'dificil')
) AS v(jugador_nombre, pistas, dificultad)
WHERE NOT EXISTS (
  SELECT 1 FROM wordle_jugadores WHERE jugador_nombre = v.jugador_nombre
);

-- Insertar datos de ejemplo para wordle_equipos solo si no existen
INSERT INTO wordle_equipos (equipo_nombre, pistas, dificultad) 
SELECT * FROM (VALUES
  -- Fácil
  ('MADRID', ARRAY['Club español, el más exitoso de Europa', 'Juega en el Santiago Bernabéu', 'Conocido como "Los Blancos"', 'Ha ganado más Champions League que nadie', 'Rival clásico del Barcelona'], 'facil'),
  ('BARCELONA', ARRAY['Club español, rival del Real Madrid', 'Juega en el Camp Nou', 'Conocido como "Barça"', 'Colores azul y granate', 'Famoso por su estilo de juego'], 'facil'),
  ('LIVERPOOL', ARRAY['Club inglés de la Premier League', 'Juega en Anfield', 'Conocido como "The Reds"', 'Himno "You''ll Never Walk Alone"', 'Ha ganado múltiples Champions League'], 'facil'),
  ('BAYERN', ARRAY['Club alemán dominante', 'Juega en el Allianz Arena', 'Colores rojo y blanco', 'Ha ganado muchas Bundesligas', 'Uno de los clubes más exitosos de Europa'], 'facil'),
  ('JUVENTUS', ARRAY['Club italiano histórico', 'Conocido como "La Vecchia Signora"', 'Colores blanco y negro', 'Juega en Turín', 'Ha dominado la Serie A por años'], 'facil'),
  -- Medio
  ('ARSENAL', ARRAY['Club inglés de Londres', 'Conocido como "The Gunners"', 'Juega en el Emirates Stadium', 'Colores rojo y blanco', 'Famoso por su estilo de juego ofensivo'], 'medio'),
  ('CHELSEA', ARRAY['Club inglés de Londres', 'Conocido como "The Blues"', 'Juega en Stamford Bridge', 'Color azul característico', 'Ha ganado múltiples títulos europeos'], 'medio'),
  ('ATLETICO', ARRAY['Club español de Madrid', 'Rival del Real Madrid', 'Juega en el Wanda Metropolitano', 'Colores rojo y blanco', 'Conocido por su juego defensivo'], 'medio'),
  ('NAPOLI', ARRAY['Club italiano del sur', 'Juega en Nápoles', 'Color azul característico', 'Ídolo histórico: Maradona', 'Campeón reciente de la Serie A'], 'medio'),
  ('DORTMUND', ARRAY['Club alemán famoso', 'Conocido como BVB', 'Colores amarillo y negro', 'Juega en el Signal Iduna Park', 'Famoso por desarrollar jóvenes talentos'], 'medio'),
  -- Difícil
  ('SEVILLA', ARRAY['Club español andaluz', 'Especialista en Europa League', 'Colores blanco y rojo', 'Juega en el Sánchez-Pizjuán', 'Ha ganado múltiples títulos europeos'], 'dificil'),
  ('ATALANTA', ARRAY['Club italiano de Bérgamo', 'Conocido por su juego ofensivo', 'Colores azul y negro', 'Revelación en Champions League', 'Estilo de juego muy atacante'], 'dificil'),
  ('BETIS', ARRAY['Club español de Sevilla', 'Rival del Sevilla FC', 'Color verde característico', 'Conocido como "Los Verdiblancos"', 'Juega en el Benito Villamarín'], 'dificil'),
  ('LAZIO', ARRAY['Club italiano de Roma', 'Rival de la AS Roma', 'Colores celeste y blanco', 'Juega en el Estadio Olímpico', 'Uno de los clubes históricos de Italia'], 'dificil')
) AS v(equipo_nombre, pistas, dificultad)
WHERE NOT EXISTS (
  SELECT 1 FROM wordle_equipos WHERE equipo_nombre = v.equipo_nombre
);