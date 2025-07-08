/*
  # Expand quiz_preguntas table with more questions for Rapid Fire Trivia

  1. Changes
    - Add more quiz questions for different difficulties
    - Include various categories (history, players, teams, rules, etc.)
    - Ensure good distribution across difficulty levels

  2. Security
    - Table already has RLS enabled
    - No security changes needed
*/

-- Insert additional quiz questions for Rapid Fire Trivia
INSERT INTO quiz_preguntas (pregunta, opciones, respuesta_correcta, categoria, dificultad, explicacion) VALUES

-- Fácil
('¿En qué año se celebró el primer Mundial de Fútbol?', ARRAY['1928', '1930', '1932', '1934'], 1, 'historia', 'facil', 'El primer Mundial se celebró en Uruguay en 1930.'),
('¿Cuántos jugadores tiene cada equipo en el campo?', ARRAY['10', '11', '12', '9'], 1, 'reglas', 'facil', 'Cada equipo tiene 11 jugadores en el campo, incluyendo el portero.'),
('¿De qué color es tradicionalmente la tarjeta de expulsión?', ARRAY['Amarilla', 'Roja', 'Verde', 'Azul'], 1, 'reglas', 'facil', 'La tarjeta roja se usa para expulsar a un jugador.'),
('¿Cuánto dura un partido de fútbol?', ARRAY['80 minutos', '90 minutos', '100 minutos', '120 minutos'], 1, 'reglas', 'facil', 'Un partido dura 90 minutos más el tiempo añadido.'),
('¿Qué país ganó el Mundial 2018?', ARRAY['Brasil', 'Alemania', 'Francia', 'Argentina'], 2, 'historia', 'facil', 'Francia ganó el Mundial de Rusia 2018.'),

-- Medio
('¿Quién es el máximo goleador en la historia de los Mundiales?', ARRAY['Pelé', 'Miroslav Klose', 'Ronaldo', 'Gerd Müller'], 1, 'estadisticas', 'medio', 'Miroslav Klose tiene 16 goles en Mundiales.'),
('¿En qué año se fundó la FIFA?', ARRAY['1902', '1904', '1906', '1908'], 1, 'historia', 'medio', 'La FIFA se fundó el 21 de mayo de 1904 en París.'),
('¿Cuál es el estadio con mayor capacidad del mundo?', ARRAY['Camp Nou', 'Wembley', 'Rungrado 1st of May Stadium', 'Rose Bowl'], 2, 'estadios', 'medio', 'El Rungrado 1st of May Stadium en Corea del Norte tiene capacidad para 114,000 espectadores.'),
('¿Qué jugador tiene más Balones de Oro?', ARRAY['Cristiano Ronaldo', 'Lionel Messi', 'Johan Cruyff', 'Michel Platini'], 1, 'jugadores', 'medio', 'Lionel Messi tiene 8 Balones de Oro.'),
('¿En qué Mundial se usó por primera vez el VAR?', ARRAY['Brasil 2014', 'Rusia 2018', 'Qatar 2022', 'Sudáfrica 2010'], 1, 'tecnologia', 'medio', 'El VAR se usó por primera vez en el Mundial de Rusia 2018.'),

-- Difícil
('¿Quién fue el primer jugador en marcar en 5 Mundiales diferentes?', ARRAY['Pelé', 'Cristiano Ronaldo', 'Lionel Messi', 'Miroslav Klose'], 1, 'estadisticas', 'dificil', 'Cristiano Ronaldo marcó en los Mundiales de 2006, 2010, 2014, 2018 y 2022.'),
('¿Cuál fue el primer club en ganar la Copa de Europa/Champions League 3 veces consecutivas?', ARRAY['Real Madrid', 'AC Milan', 'Bayern Munich', 'Liverpool'], 0, 'historia', 'dificil', 'Real Madrid ganó las primeras 5 Copas de Europa consecutivas (1956-1960).'),
('¿En qué año se introdujo la regla del fuera de juego moderno?', ARRAY['1863', '1925', '1990', '2005'], 1, 'reglas', 'dificil', 'La regla moderna del fuera de juego se introdujo en 1925.'),
('¿Quién fue el primer jugador africano en ganar el Balón de Oro?', ARRAY['Samuel Eto''o', 'Didier Drogba', 'George Weah', 'Yaya Touré'], 2, 'jugadores', 'dificil', 'George Weah de Liberia ganó el Balón de Oro en 1995.'),
('¿Cuál es el récord de goles en una sola edición de Mundial?', ARRAY['11 goles', '13 goles', '15 goles', '17 goles'], 1, 'estadisticas', 'dificil', 'Just Fontaine marcó 13 goles en el Mundial de Suecia 1958.'),

-- Más preguntas fáciles
('¿Cómo se llama el trofeo del Mundial?', ARRAY['Copa FIFA', 'Copa Jules Rimet', 'Copa del Mundo FIFA', 'Trofeo Mundial'], 2, 'historia', 'facil', 'El trofeo actual se llama Copa del Mundo FIFA.'),
('¿Cuántas sustituciones se pueden hacer en un partido?', ARRAY['3', '5', '7', 'Ilimitadas'], 1, 'reglas', 'facil', 'Se pueden hacer hasta 5 sustituciones por equipo.'),
('¿Qué significa "hat-trick"?', ARRAY['3 goles de un jugador', '3 tarjetas amarillas', '3 córners seguidos', '3 faltas'], 0, 'terminologia', 'facil', 'Hat-trick es cuando un jugador marca 3 goles en un partido.'),

-- Más preguntas medio
('¿Qué selección ha ganado más Copas América?', ARRAY['Brasil', 'Argentina', 'Uruguay', 'Chile'], 2, 'competiciones', 'medio', 'Uruguay ha ganado 15 Copas América.'),
('¿En qué año se creó la Champions League?', ARRAY['1955', '1992', '1960', '1970'], 1, 'historia', 'medio', 'La Champions League se creó en 1992, reemplazando la Copa de Europa.'),
('¿Cuál es el club con más títulos de Champions League?', ARRAY['AC Milan', 'Real Madrid', 'Barcelona', 'Liverpool'], 1, 'clubes', 'medio', 'Real Madrid tiene 15 títulos de Champions League/Copa de Europa.'),

-- Más preguntas difíciles
('¿Quién fue el primer portero en ganar el Balón de Oro?', ARRAY['Gianluigi Buffon', 'Lev Yashin', 'Gordon Banks', 'Dino Zoff'], 1, 'jugadores', 'dificil', 'Lev Yashin ganó el Balón de Oro en 1963, único portero en lograrlo.'),
('¿En qué Mundial se jugó el partido con más goles?', ARRAY['Suiza 1954', 'Francia 1998', 'Brasil 1950', 'México 1970'], 0, 'estadisticas', 'dificil', 'Austria vs Suiza (7-5) en el Mundial de Suiza 1954 tuvo 12 goles.'),
('¿Cuál fue el primer país en ganar un Mundial como anfitrión?', ARRAY['Brasil', 'Uruguay', 'Italia', 'Inglaterra'], 1, 'historia', 'dificil', 'Uruguay ganó el primer Mundial en 1930 siendo anfitrión.');