/*
  # Add more players for all difficulty levels

  1. New Players
    - Add players for easy, medium, and hard difficulty levels
    - Include proper hints and correct answers
    - Ensure good distribution across difficulties

  2. Data Quality
    - All players have complete data (name, hints, correct answers)
    - Hints are progressive in difficulty
    - Multiple accepted answer variations
*/

-- Add more players for 'facil' difficulty
INSERT INTO jugadores (
  nombre,
  respuestas_correctas,
  posicion,
  nacionalidad,
  club_actual,
  fecha_nacimiento,
  pistas,
  dificultad
) VALUES
(
  'Neymar Jr.',
  ARRAY['neymar', 'Neymar', 'NEYMAR', 'neymar jr', 'Neymar Jr.', 'neymar junior'],
  'Extremo',
  'Brasil',
  'Al Hilal',
  '1992-02-05',
  ARRAY[
    'Es brasileño y nació en 1992',
    'Jugó en el Barcelona junto a Messi',
    'Se trasladó al PSG por una cifra récord',
    'Es conocido por sus habilidades y dribles',
    'Actualmente juega en Arabia Saudí'
  ],
  'facil'
),
(
  'Kylian Mbappé',
  ARRAY['mbappe', 'Mbappé', 'MBAPPE', 'kylian mbappe', 'Kylian Mbappé', 'mbappe kylian'],
  'Delantero',
  'Francia',
  'Real Madrid',
  '1998-12-20',
  ARRAY[
    'Es francés y muy joven, nacido en 1998',
    'Ganó la Copa del Mundo con Francia en 2018',
    'Es extremadamente rápido',
    'Jugó en el PSG antes de irse al Real Madrid',
    'Es considerado el futuro del fútbol mundial'
  ],
  'facil'
),
(
  'Erling Haaland',
  ARRAY['haaland', 'Haaland', 'HAALAND', 'erling haaland', 'Erling Haaland'],
  'Delantero',
  'Noruega',
  'Manchester City',
  '2000-07-21',
  ARRAY[
    'Es noruego y muy joven',
    'Es conocido por su increíble capacidad goleadora',
    'Jugó en el Borussia Dortmund',
    'Se unió al Manchester City en 2022',
    'Es hijo de un ex-futbolista profesional'
  ],
  'facil'
);

-- Add more players for 'medio' difficulty
INSERT INTO jugadores (
  nombre,
  respuestas_correctas,
  posicion,
  nacionalidad,
  club_actual,
  fecha_nacimiento,
  pistas,
  dificultad
) VALUES
(
  'Kevin De Bruyne',
  ARRAY['de bruyne', 'De Bruyne', 'DE BRUYNE', 'kevin de bruyne', 'Kevin De Bruyne'],
  'Centrocampista',
  'Bélgica',
  'Manchester City',
  '1991-06-28',
  ARRAY[
    'Es belga y juega como centrocampista',
    'Es conocido por sus pases y visión de juego',
    'Jugó en el Chelsea antes del Manchester City',
    'Es el capitán de la selección belga',
    'Es considerado uno de los mejores mediocampistas del mundo'
  ],
  'medio'
),
(
  'Virgil van Dijk',
  ARRAY['van dijk', 'Van Dijk', 'VAN DIJK', 'virgil van dijk', 'Virgil van Dijk'],
  'Defensa Central',
  'Países Bajos',
  'Liverpool',
  '1991-07-08',
  ARRAY[
    'Es holandés y juega como defensa central',
    'Es el capitán del Liverpool',
    'Ganó la Champions League y la Premier League',
    'Es conocido por su liderazgo y juego aéreo',
    'Fue transferido desde el Southampton'
  ],
  'medio'
),
(
  'Luka Modrić',
  ARRAY['modric', 'Modrić', 'MODRIC', 'luka modric', 'Luka Modrić', 'luka modric'],
  'Centrocampista',
  'Croacia',
  'Real Madrid',
  '1985-09-09',
  ARRAY[
    'Es croata y veterano centrocampista',
    'Ganó el Balón de Oro en 2018',
    'Llegó al Real Madrid desde el Tottenham',
    'Fue clave en el subcampeonato mundial de Croacia',
    'Ha ganado múltiples Champions League'
  ],
  'medio'
),
(
  'Robert Lewandowski',
  ARRAY['lewandowski', 'Lewandowski', 'LEWANDOWSKI', 'robert lewandowski', 'Robert Lewandowski'],
  'Delantero',
  'Polonia',
  'Barcelona',
  '1988-08-21',
  ARRAY[
    'Es polaco y un goleador prolífico',
    'Jugó muchos años en el Bayern Munich',
    'Se unió al Barcelona en 2022',
    'Ha ganado múltiples Botas de Oro',
    'Es el capitán de la selección polaca'
  ],
  'medio'
),
(
  'Mohamed Salah',
  ARRAY['salah', 'Salah', 'SALAH', 'mohamed salah', 'Mohamed Salah', 'mo salah'],
  'Extremo',
  'Egipto',
  'Liverpool',
  '1992-06-15',
  ARRAY[
    'Es egipcio y juega en el Liverpool',
    'Es conocido como "The Egyptian King"',
    'Jugó en la Roma antes del Liverpool',
    'Es el máximo goleador de Egipto',
    'Es zurdo y juega por la banda derecha'
  ],
  'medio'
);

-- Add more players for 'dificil' difficulty
INSERT INTO jugadores (
  nombre,
  respuestas_correctas,
  posicion,
  nacionalidad,
  club_actual,
  fecha_nacimiento,
  pistas,
  dificultad
) VALUES
(
  'Pedri',
  ARRAY['pedri', 'Pedri', 'PEDRI', 'pedro gonzalez', 'Pedro González'],
  'Centrocampista',
  'España',
  'Barcelona',
  '2002-11-25',
  ARRAY[
    'Es un joven centrocampista español',
    'Surgió de las categorías inferiores del Barcelona',
    'Ganó el Golden Boy en 2021',
    'Fue clave en la Eurocopa 2021 con España',
    'Es considerado una de las mayores promesas del fútbol'
  ],
  'dificil'
),
(
  'Jamal Musiala',
  ARRAY['musiala', 'Musiala', 'MUSIALA', 'jamal musiala', 'Jamal Musiala'],
  'Centrocampista',
  'Alemania',
  'Bayern Munich',
  '2003-02-26',
  ARRAY[
    'Es un joven talento alemán',
    'Nació en Alemania pero creció en Inglaterra',
    'Juega para el Bayern Munich',
    'Eligió representar a Alemania sobre Inglaterra',
    'Es conocido por su técnica y regate'
  ],
  'dificil'
),
(
  'Gavi',
  ARRAY['gavi', 'Gavi', 'GAVI', 'pablo gavi', 'Pablo Gavi'],
  'Centrocampista',
  'España',
  'Barcelona',
  '2004-08-05',
  ARRAY[
    'Es uno de los jugadores más jóvenes del Barcelona',
    'Debutó con la selección española siendo muy joven',
    'Surgió de La Masia',
    'Ganó el Golden Boy en 2022',
    'Es compañero de Pedri en el Barcelona'
  ],
  'dificil'
),
(
  'Jude Bellingham',
  ARRAY['bellingham', 'Bellingham', 'BELLINGHAM', 'jude bellingham', 'Jude Bellingham'],
  'Centrocampista',
  'Inglaterra',
  'Real Madrid',
  '2003-06-29',
  ARRAY[
    'Es un joven centrocampista inglés',
    'Se trasladó al Real Madrid desde el Borussia Dortmund',
    'Es internacional con Inglaterra',
    'Es conocido por su madurez a pesar de su edad',
    'Fue una de las transferencias más caras de 2023'
  ],
  'dificil'
);

-- Update existing players to ensure they have proper difficulty levels
UPDATE jugadores SET dificultad = 'facil' WHERE nombre = 'Lionel Messi';
UPDATE jugadores SET dificultad = 'facil' WHERE nombre = 'Cristiano Ronaldo';