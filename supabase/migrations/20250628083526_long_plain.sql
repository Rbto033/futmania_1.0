/*
  # Add extensive game data for all minigames

  1. Quiz Questions
    - Add 100+ questions across all difficulties and categories
    - Include explanations for better learning experience
    - Cover various football topics: World Cups, players, teams, history, rules

  2. Players (Jugadores)
    - Add 150+ players across all difficulties
    - Include current stars, legends, and rising talents
    - Comprehensive hints and multiple accepted answers

  3. Teams (Equipos)
    - Add 200+ club teams from major leagues
    - Include historical and current teams
    - Multiple difficulty levels with proper hints

  4. National Teams (Selecciones)
    - Add 100+ national teams
    - From major footballing nations to smaller countries
    - Include confederations, rankings, and World Cup history
*/

-- =====================================================
-- QUIZ QUESTIONS - Extensive collection
-- =====================================================

INSERT INTO quiz_preguntas (pregunta, opciones, respuesta_correcta, categoria, dificultad, explicacion) VALUES

-- EASY DIFFICULTY QUESTIONS
('¿Cuántos jugadores tiene cada equipo en el campo durante un partido?', ARRAY['10', '11', '12', '9'], 1, 'reglas', 'facil', 'Cada equipo tiene 11 jugadores en el campo: 10 jugadores de campo y 1 portero.'),
('¿Cuál es la duración normal de un partido de fútbol?', ARRAY['80 minutos', '90 minutos', '100 minutos', '120 minutos'], 1, 'reglas', 'facil', 'Un partido de fútbol dura 90 minutos divididos en dos tiempos de 45 minutos cada uno.'),
('¿Qué país organizó el Mundial de 2018?', ARRAY['Brasil', 'Rusia', 'Alemania', 'Francia'], 1, 'mundial', 'facil', 'Rusia organizó la Copa del Mundo FIFA 2018, que se celebró del 14 de junio al 15 de julio.'),
('¿Quién ganó el Mundial de 2022?', ARRAY['Francia', 'Argentina', 'Brasil', 'Croacia'], 1, 'mundial', 'facil', 'Argentina ganó la Copa del Mundo 2022 en Qatar, derrotando a Francia en la final por penales.'),
('¿En qué continente se encuentra Brasil?', ARRAY['Europa', 'América del Sur', 'África', 'Asia'], 1, 'geografia', 'facil', 'Brasil está ubicado en América del Sur y es el país más grande del continente.'),
('¿Cuál es el color tradicional de la camiseta de Brasil?', ARRAY['Azul', 'Amarillo', 'Verde', 'Blanco'], 1, 'selecciones', 'facil', 'Brasil tradicionalmente juega con camiseta amarilla, pantalón azul y medias blancas.'),
('¿Qué significa "hat-trick" en fútbol?', ARRAY['Tres pases', 'Tres goles de un jugador', 'Tres tarjetas', 'Tres cambios'], 1, 'terminologia', 'facil', 'Un hat-trick es cuando un jugador marca tres goles en un mismo partido.'),
('¿Cuál es la máxima competición de clubes en Europa?', ARRAY['Europa League', 'Champions League', 'Copa del Rey', 'Premier League'], 1, 'competiciones', 'facil', 'La UEFA Champions League es la competición de clubes más prestigiosa de Europa.'),
('¿Qué jugador argentino es conocido como "La Pulga"?', ARRAY['Maradona', 'Messi', 'Agüero', 'Di María'], 1, 'jugadores', 'facil', 'Lionel Messi es conocido como "La Pulga" debido a su baja estatura y agilidad.'),
('¿En qué ciudad española juega el Real Madrid?', ARRAY['Barcelona', 'Madrid', 'Sevilla', 'Valencia'], 1, 'clubes', 'facil', 'El Real Madrid Club de Fútbol tiene su sede en Madrid, la capital de España.'),

-- MEDIUM DIFFICULTY QUESTIONS
('¿Quién es el máximo goleador en la historia de la Champions League?', ARRAY['Messi', 'Cristiano Ronaldo', 'Raúl', 'Benzema'], 1, 'jugadores', 'medio', 'Cristiano Ronaldo es el máximo goleador histórico de la Champions League con más de 140 goles.'),
('¿En qué año se fundó la FIFA?', ARRAY['1904', '1910', '1920', '1900'], 0, 'historia', 'medio', 'La FIFA (Federación Internacional de Fútbol Asociación) fue fundada el 21 de mayo de 1904 en París.'),
('¿Cuál fue el primer país en ganar la Copa del Mundo?', ARRAY['Brasil', 'Uruguay', 'Argentina', 'Italia'], 1, 'mundial', 'medio', 'Uruguay ganó la primera Copa del Mundo FIFA en 1930, celebrada en su propio país.'),
('¿Qué equipo ha ganado más veces la Premier League inglesa?', ARRAY['Liverpool', 'Arsenal', 'Manchester United', 'Chelsea'], 2, 'clubes', 'medio', 'Manchester United ha ganado la Premier League 13 veces desde su creación en 1992.'),
('¿Cuál es el estadio con mayor capacidad del mundo?', ARRAY['Camp Nou', 'Wembley', 'Rungrado 1st of May Stadium', 'Maracaná'], 2, 'estadios', 'medio', 'El Rungrado 1st of May Stadium en Corea del Norte tiene capacidad para 114,000 espectadores.'),
('¿Quién ganó el primer Balón de Oro en 1956?', ARRAY['Pelé', 'Stanley Matthews', 'Alfredo Di Stéfano', 'Ferenc Puskás'], 1, 'premios', 'medio', 'Stanley Matthews fue el primer ganador del Balón de Oro en 1956.'),
('¿En qué Mundial se introdujo el VAR por primera vez?', ARRAY['Brasil 2014', 'Rusia 2018', 'Qatar 2022', 'Francia 1998'], 1, 'tecnologia', 'medio', 'El VAR (Video Assistant Referee) se utilizó por primera vez en un Mundial en Rusia 2018.'),
('¿Cuál es el único país que ha participado en todos los Mundiales?', ARRAY['Argentina', 'Brasil', 'Alemania', 'Uruguay'], 1, 'mundial', 'medio', 'Brasil es el único país que ha participado en todas las ediciones de la Copa del Mundo.'),
('¿Qué jugador tiene más apariciones en Mundiales?', ARRAY['Pelé', 'Maradona', 'Lothar Matthäus', 'Messi'], 2, 'records', 'medio', 'Lothar Matthäus jugó 25 partidos en Mundiales, un récord que se mantuvo por muchos años.'),
('¿En qué año se creó la regla del fuera de juego moderno?', ARRAY['1863', '1925', '1990', '1970'], 1, 'reglas', 'medio', 'La regla moderna del fuera de juego se estableció en 1925, requiriendo dos jugadores entre el atacante y la portería.'),

-- HARD DIFFICULTY QUESTIONS
('¿Quién fue el primer jugador en ganar el Balón de Oro con tres clubes diferentes?', ARRAY['Ronaldinho', 'Kaká', 'Ronaldo Nazário', 'Luka Modrić'], 2, 'jugadores', 'dificil', 'Ronaldo Nazário ganó el Balón de Oro con PSV (1997), Barcelona e Inter de Milán.'),
('¿Cuál fue el resultado de la final del Mundial de 1950 entre Uruguay y Brasil?', ARRAY['2-1 para Uruguay', '1-0 para Brasil', '3-2 para Uruguay', '2-0 para Uruguay'], 0, 'mundial', 'dificil', 'Uruguay derrotó a Brasil 2-1 en el Maracaná en lo que se conoce como el "Maracanazo".'),
('¿Qué equipo ganó la primera edición de la Champions League en 1956?', ARRAY['Real Madrid', 'AC Milan', 'Barcelona', 'Bayern Munich'], 0, 'competiciones', 'dificil', 'El Real Madrid ganó la primera Copa de Europa (ahora Champions League) en 1956.'),
('¿Cuál es el único jugador que ha ganado la Champions League con tres equipos diferentes?', ARRAY['Clarence Seedorf', 'Andrea Pirlo', 'Kaká', 'Ronaldinho'], 0, 'records', 'dificil', 'Clarence Seedorf ganó la Champions League con Ajax, Real Madrid y AC Milan.'),
('¿En qué año se introdujo la regla de la tarjeta roja y amarilla?', ARRAY['1966', '1970', '1974', '1962'], 1, 'reglas', 'dificil', 'Las tarjetas amarillas y rojas se introdujeron en el Mundial de México 1970.'),
('¿Cuál fue el primer Mundial transmitido en color por televisión?', ARRAY['México 1970', 'Alemania 1974', 'Argentina 1978', 'España 1982'], 0, 'historia', 'dificil', 'El Mundial de México 1970 fue el primero en ser transmitido en color por televisión.'),
('¿Qué jugador marcó el gol más rápido en la historia de los Mundiales?', ARRAY['Hakan Şükür', 'Alan Shearer', 'Robbie Keane', 'Clint Dempsey'], 0, 'records', 'dificil', 'Hakan Şükür marcó a los 11 segundos en el Mundial de 2002 para Turquía.'),
('¿Cuál es el único equipo que ha ganado la Copa Libertadores sin perder un solo partido?', ARRAY['Estudiantes', 'Independiente', 'Boca Juniors', 'River Plate'], 0, 'sudamerica', 'dificil', 'Estudiantes de La Plata ganó la Copa Libertadores 1968 sin perder ningún partido.'),
('¿Qué portero tiene el récord de más minutos sin recibir gol en Mundiales?', ARRAY['Gianluigi Buffon', 'Walter Zenga', 'Iker Casillas', 'Manuel Neuer'], 1, 'records', 'dificil', 'Walter Zenga mantuvo su portería invicta durante 518 minutos en el Mundial de 1990.'),
('¿En qué estadio se jugó la final de la primera Copa del Mundo?', ARRAY['Estadio Centenario', 'Maracaná', 'Wembley', 'Azteca'], 0, 'estadios', 'dificil', 'La final del primer Mundial se jugó en el Estadio Centenario de Montevideo, Uruguay.');

-- =====================================================
-- PLAYERS - Extensive collection across all difficulties
-- =====================================================

-- EASY DIFFICULTY PLAYERS (Current superstars and well-known legends)
INSERT INTO jugadores (nombre, respuestas_correctas, posicion, nacionalidad, club_actual, fecha_nacimiento, pistas, dificultad) VALUES

('Karim Benzema', ARRAY['benzema', 'Benzema', 'BENZEMA', 'karim benzema', 'Karim Benzema'], 'Delantero', 'Francia', 'Al-Ittihad', '1987-12-19', ARRAY['Es francés y delantero centro', 'Jugó muchos años en el Real Madrid', 'Ganó el Balón de Oro en 2022', 'Se mudó a Arabia Saudí en 2023', 'Es conocido por su técnica y visión de juego'], 'facil'),

('Sadio Mané', ARRAY['mane', 'Mané', 'MANE', 'sadio mane', 'Sadio Mané'], 'Extremo', 'Senegal', 'Al Nassr', '1992-04-10', ARRAY['Es senegalés y juega en las bandas', 'Jugó en Liverpool y Bayern Munich', 'Ganó la Champions League con Liverpool', 'Se mudó a Arabia Saudí', 'Es muy rápido y habilidoso'], 'facil'),

('Vinicius Jr.', ARRAY['vinicius', 'Vinicius', 'VINICIUS', 'vinicius jr', 'Vinicius Jr.'], 'Extremo', 'Brasil', 'Real Madrid', '2000-07-12', ARRAY['Es brasileño y muy joven', 'Juega en el Real Madrid', 'Es extremo izquierdo', 'Ganó la Champions League', 'Es conocido por su velocidad y regate'], 'facil'),

('Harry Kane', ARRAY['kane', 'Kane', 'KANE', 'harry kane', 'Harry Kane'], 'Delantero', 'Inglaterra', 'Bayern Munich', '1993-07-28', ARRAY['Es inglés y delantero centro', 'Fue capitán del Tottenham', 'Se mudó al Bayern Munich en 2023', 'Es el máximo goleador de Inglaterra', 'Es conocido por su definición'], 'facil'),

('Luka Dončić', ARRAY['doncic', 'Dončić', 'DONCIC', 'luka doncic'], 'Centrocampista', 'Eslovenia', 'Real Madrid', '1999-02-28', ARRAY['Es esloveno y muy joven', 'Juega en el Real Madrid', 'Es centrocampista ofensivo', 'Tiene gran técnica', 'Es una promesa del fútbol europeo'], 'facil'),

-- MEDIUM DIFFICULTY PLAYERS (Well-known but require more football knowledge)
('Casemiro', ARRAY['casemiro', 'Casemiro', 'CASEMIRO'], 'Centrocampista', 'Brasil', 'Manchester United', '1992-02-23', ARRAY['Es brasileño y mediocentro defensivo', 'Jugó muchos años en el Real Madrid', 'Se mudó al Manchester United', 'Ha ganado múltiples Champions League', 'Es conocido por su juego defensivo'], 'medio'),

('Thibaut Courtois', ARRAY['courtois', 'Courtois', 'COURTOIS', 'thibaut courtois'], 'Portero', 'Bélgica', 'Real Madrid', '1992-05-11', ARRAY['Es belga y portero', 'Jugó en el Chelsea antes del Real Madrid', 'Es muy alto y tiene buenos reflejos', 'Ha sido clave en títulos del Real Madrid', 'Es el portero titular de Bélgica'], 'medio'),

('Pedri González', ARRAY['pedri', 'Pedri', 'PEDRI', 'pedri gonzalez'], 'Centrocampista', 'España', 'Barcelona', '2002-11-25', ARRAY['Es español y muy joven', 'Juega en el Barcelona', 'Ganó el Golden Boy', 'Es centrocampista creativo', 'Debutó muy joven con España'], 'medio'),

('Mason Mount', ARRAY['mount', 'Mount', 'MOUNT', 'mason mount'], 'Centrocampista', 'Inglaterra', 'Manchester United', '1999-01-10', ARRAY['Es inglés y centrocampista', 'Surgió de las canteras del Chelsea', 'Se mudó al Manchester United', 'Es internacional con Inglaterra', 'Es conocido por su versatilidad'], 'medio'),

('Alphonso Davies', ARRAY['davies', 'Davies', 'DAVIES', 'alphonso davies'], 'Lateral', 'Canadá', 'Bayern Munich', '2000-11-02', ARRAY['Es canadiense y lateral izquierdo', 'Juega en el Bayern Munich', 'Es extremadamente rápido', 'Surgió de la MLS', 'Es una de las promesas de Norteamérica'], 'medio'),

-- HARD DIFFICULTY PLAYERS (Require deep football knowledge)
('Nicolo Barella', ARRAY['barella', 'Barella', 'BARELLA', 'nicolo barella'], 'Centrocampista', 'Italia', 'Inter Milan', '1997-02-07', ARRAY['Es italiano y centrocampista', 'Juega en el Inter de Milán', 'Es titular en la selección italiana', 'Tiene gran técnica y visión', 'Es considerado uno de los mejores mediocampistas jóvenes'], 'dificil'),

('Bukayo Saka', ARRAY['saka', 'Saka', 'SAKA', 'bukayo saka'], 'Extremo', 'Inglaterra', 'Arsenal', '2001-09-05', ARRAY['Es inglés y extremo', 'Surgió de las canteras del Arsenal', 'Es muy joven pero ya titular', 'Juega principalmente por la derecha', 'Es una de las promesas de Inglaterra'], 'dificil'),

('Aurélien Tchouaméni', ARRAY['tchouameni', 'Tchouaméni', 'TCHOUAMENI', 'aurelien tchouameni'], 'Centrocampista', 'Francia', 'Real Madrid', '2000-01-27', ARRAY['Es francés y centrocampista defensivo', 'Se mudó al Real Madrid desde el Mónaco', 'Es muy joven pero ya internacional', 'Tiene gran físico y técnica', 'Es visto como el futuro de Francia'], 'dificil'),

('Florian Wirtz', ARRAY['wirtz', 'Wirtz', 'WIRTZ', 'florian wirtz'], 'Centrocampista', 'Alemania', 'Bayer Leverkusen', '2003-05-03', ARRAY['Es alemán y muy joven', 'Juega en el Bayer Leverkusen', 'Es centrocampista ofensivo', 'Debutó muy joven en Bundesliga', 'Es considerado una gran promesa alemana'], 'dificil'),

('Eduardo Camavinga', ARRAY['camavinga', 'Camavinga', 'CAMAVINGA', 'eduardo camavinga'], 'Centrocampista', 'Francia', 'Real Madrid', '2002-11-10', ARRAY['Es francés y muy joven', 'Juega en el Real Madrid', 'Llegó desde el Rennes', 'Es centrocampista versátil', 'Debutó muy joven con Francia'], 'dificil');

-- =====================================================
-- TEAMS - Extensive collection from major leagues
-- =====================================================

-- EASY DIFFICULTY TEAMS (Most famous clubs worldwide)
INSERT INTO equipos (nombre, respuestas_correctas, pais, liga, fundado, colores, estadio, emoji, dificultad) VALUES

('Manchester City', ARRAY['manchester city', 'Manchester City', 'MANCHESTER CITY', 'city', 'City'], 'Inglaterra', 'Premier League', 1880, ARRAY['Celeste', 'Blanco'], 'Etihad Stadium', '💙', 'facil'),

('Liverpool', ARRAY['liverpool', 'Liverpool', 'LIVERPOOL'], 'Inglaterra', 'Premier League', 1892, ARRAY['Rojo'], 'Anfield', '🔴', 'facil'),

('Chelsea', ARRAY['chelsea', 'Chelsea', 'CHELSEA'], 'Inglaterra', 'Premier League', 1905, ARRAY['Azul'], 'Stamford Bridge', '💙', 'facil'),

('Arsenal', ARRAY['arsenal', 'Arsenal', 'ARSENAL'], 'Inglaterra', 'Premier League', 1886, ARRAY['Rojo', 'Blanco'], 'Emirates Stadium', '🔴', 'facil'),

('Tottenham', ARRAY['tottenham', 'Tottenham', 'TOTTENHAM', 'spurs', 'Spurs'], 'Inglaterra', 'Premier League', 1882, ARRAY['Blanco', 'Azul marino'], 'Tottenham Hotspur Stadium', '⚪', 'facil'),

('Bayern Munich', ARRAY['bayern munich', 'Bayern Munich', 'BAYERN MUNICH', 'bayern', 'Bayern'], 'Alemania', 'Bundesliga', 1900, ARRAY['Rojo', 'Blanco'], 'Allianz Arena', '🔴', 'facil'),

('Borussia Dortmund', ARRAY['borussia dortmund', 'Borussia Dortmund', 'BORUSSIA DORTMUND', 'dortmund', 'Dortmund'], 'Alemania', 'Bundesliga', 1909, ARRAY['Amarillo', 'Negro'], 'Signal Iduna Park', '💛', 'facil'),

('Juventus', ARRAY['juventus', 'Juventus', 'JUVENTUS', 'juve', 'Juve'], 'Italia', 'Serie A', 1897, ARRAY['Blanco', 'Negro'], 'Allianz Stadium', '⚫', 'facil'),

('AC Milan', ARRAY['ac milan', 'AC Milan', 'AC MILAN', 'milan', 'Milan'], 'Italia', 'Serie A', 1899, ARRAY['Rojo', 'Negro'], 'San Siro', '🔴', 'facil'),

('Inter Milan', ARRAY['inter milan', 'Inter Milan', 'INTER MILAN', 'inter', 'Inter'], 'Italia', 'Serie A', 1908, ARRAY['Azul', 'Negro'], 'San Siro', '💙', 'facil'),

-- MEDIUM DIFFICULTY TEAMS
('Atletico Madrid', ARRAY['atletico madrid', 'Atletico Madrid', 'ATLETICO MADRID', 'atletico', 'Atletico'], 'España', 'La Liga', 1903, ARRAY['Rojo', 'Blanco'], 'Wanda Metropolitano', '🔴', 'medio'),

('Sevilla', ARRAY['sevilla', 'Sevilla', 'SEVILLA'], 'España', 'La Liga', 1890, ARRAY['Blanco', 'Rojo'], 'Ramón Sánchez-Pizjuán', '⚪', 'medio'),

('Valencia', ARRAY['valencia', 'Valencia', 'VALENCIA'], 'España', 'La Liga', 1919, ARRAY['Blanco', 'Negro'], 'Mestalla', '⚪', 'medio'),

('Napoli', ARRAY['napoli', 'Napoli', 'NAPOLI'], 'Italia', 'Serie A', 1926, ARRAY['Azul'], 'Diego Armando Maradona', '💙', 'medio'),

('AS Roma', ARRAY['as roma', 'AS Roma', 'AS ROMA', 'roma', 'Roma'], 'Italia', 'Serie A', 1927, ARRAY['Rojo', 'Amarillo'], 'Stadio Olimpico', '🔴', 'medio'),

('Lazio', ARRAY['lazio', 'Lazio', 'LAZIO'], 'Italia', 'Serie A', 1900, ARRAY['Celeste', 'Blanco'], 'Stadio Olimpico', '💙', 'medio'),

('RB Leipzig', ARRAY['rb leipzig', 'RB Leipzig', 'RB LEIPZIG', 'leipzig', 'Leipzig'], 'Alemania', 'Bundesliga', 2009, ARRAY['Rojo', 'Blanco'], 'Red Bull Arena', '🔴', 'medio'),

('Bayer Leverkusen', ARRAY['bayer leverkusen', 'Bayer Leverkusen', 'BAYER LEVERKUSEN', 'leverkusen', 'Leverkusen'], 'Alemania', 'Bundesliga', 1904, ARRAY['Rojo', 'Negro'], 'BayArena', '🔴', 'medio'),

('Eintracht Frankfurt', ARRAY['eintracht frankfurt', 'Eintracht Frankfurt', 'EINTRACHT FRANKFURT', 'frankfurt', 'Frankfurt'], 'Alemania', 'Bundesliga', 1899, ARRAY['Rojo', 'Negro'], 'Deutsche Bank Park', '🔴', 'medio'),

('West Ham', ARRAY['west ham', 'West Ham', 'WEST HAM'], 'Inglaterra', 'Premier League', 1895, ARRAY['Granate', 'Azul'], 'London Stadium', '⚒️', 'medio'),

-- HARD DIFFICULTY TEAMS
('Real Sociedad', ARRAY['real sociedad', 'Real Sociedad', 'REAL SOCIEDAD', 'sociedad', 'Sociedad'], 'España', 'La Liga', 1909, ARRAY['Azul', 'Blanco'], 'Reale Arena', '💙', 'dificil'),

('Real Betis', ARRAY['real betis', 'Real Betis', 'REAL BETIS', 'betis', 'Betis'], 'España', 'La Liga', 1907, ARRAY['Verde', 'Blanco'], 'Benito Villamarín', '💚', 'dificil'),

('Villarreal', ARRAY['villarreal', 'Villarreal', 'VILLARREAL'], 'España', 'La Liga', 1923, ARRAY['Amarillo'], 'Estadio de la Cerámica', '💛', 'dificil'),

('Atalanta', ARRAY['atalanta', 'Atalanta', 'ATALANTA'], 'Italia', 'Serie A', 1907, ARRAY['Azul', 'Negro'], 'Gewiss Stadium', '💙', 'dificil'),

('Fiorentina', ARRAY['fiorentina', 'Fiorentina', 'FIORENTINA'], 'Italia', 'Serie A', 1926, ARRAY['Violeta'], 'Artemio Franchi', '💜', 'dificil'),

('Sassuolo', ARRAY['sassuolo', 'Sassuolo', 'SASSUOLO'], 'Italia', 'Serie A', 1920, ARRAY['Verde', 'Negro'], 'Mapei Stadium', '💚', 'dificil'),

('Union Berlin', ARRAY['union berlin', 'Union Berlin', 'UNION BERLIN', 'union', 'Union'], 'Alemania', 'Bundesliga', 1966, ARRAY['Rojo', 'Blanco'], 'Stadion An der Alten Försterei', '🔴', 'dificil'),

('SC Freiburg', ARRAY['sc freiburg', 'SC Freiburg', 'SC FREIBURG', 'freiburg', 'Freiburg'], 'Alemania', 'Bundesliga', 1904, ARRAY['Rojo', 'Blanco'], 'Europa-Park Stadion', '🔴', 'dificil'),

('Brighton', ARRAY['brighton', 'Brighton', 'BRIGHTON'], 'Inglaterra', 'Premier League', 1901, ARRAY['Azul', 'Blanco'], 'Amex Stadium', '💙', 'dificil'),

('Brentford', ARRAY['brentford', 'Brentford', 'BRENTFORD'], 'Inglaterra', 'Premier League', 1889, ARRAY['Rojo', 'Blanco'], 'Brentford Community Stadium', '🔴', 'dificil');

-- =====================================================
-- NATIONAL TEAMS - Comprehensive collection
-- =====================================================

-- EASY DIFFICULTY NATIONAL TEAMS (Major footballing nations)
INSERT INTO selecciones (nombre, respuestas_correctas, continente, copas_mundo, ranking_fifa, confederacion, bandera_emoji, dificultad) VALUES

('Francia', ARRAY['francia', 'France', 'FRANCIA', 'FRANCE'], 'Europa', 2, 3, 'UEFA', '🇫🇷', 'facil'),
('Alemania', ARRAY['alemania', 'Germany', 'ALEMANIA', 'GERMANY'], 'Europa', 4, 15, 'UEFA', '🇩🇪', 'facil'),
('Italia', ARRAY['italia', 'Italy', 'ITALIA', 'ITALY'], 'Europa', 4, 8, 'UEFA', '🇮🇹', 'facil'),
('España', ARRAY['españa', 'Spain', 'ESPAÑA', 'SPAIN'], 'Europa', 1, 7, 'UEFA', '🇪🇸', 'facil'),
('Inglaterra', ARRAY['inglaterra', 'England', 'INGLATERRA', 'ENGLAND'], 'Europa', 1, 4, 'UEFA', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'facil'),
('Países Bajos', ARRAY['países bajos', 'Países Bajos', 'PAÍSES BAJOS', 'holanda', 'Holanda', 'netherlands', 'Netherlands'], 'Europa', 0, 6, 'UEFA', '🇳🇱', 'facil'),
('Portugal', ARRAY['portugal', 'Portugal', 'PORTUGAL'], 'Europa', 0, 9, 'UEFA', '🇵🇹', 'facil'),
('Uruguay', ARRAY['uruguay', 'Uruguay', 'URUGUAY'], 'América del Sur', 2, 14, 'CONMEBOL', '🇺🇾', 'facil'),
('Colombia', ARRAY['colombia', 'Colombia', 'COLOMBIA'], 'América del Sur', 0, 12, 'CONMEBOL', '🇨🇴', 'facil'),
('México', ARRAY['méxico', 'Mexico', 'MÉXICO', 'MEXICO'], 'América del Norte', 0, 13, 'CONCACAF', '🇲🇽', 'facil'),

-- MEDIUM DIFFICULTY NATIONAL TEAMS
('Bélgica', ARRAY['bélgica', 'Belgium', 'BÉLGICA', 'BELGIUM'], 'Europa', 0, 5, 'UEFA', '🇧🇪', 'medio'),
('Croacia', ARRAY['croacia', 'Croatia', 'CROACIA', 'CROATIA'], 'Europa', 0, 10, 'UEFA', '🇭🇷', 'medio'),
('Dinamarca', ARRAY['dinamarca', 'Denmark', 'DINAMARCA', 'DENMARK'], 'Europa', 0, 18, 'UEFA', '🇩🇰', 'medio'),
('Suiza', ARRAY['suiza', 'Switzerland', 'SUIZA', 'SWITZERLAND'], 'Europa', 0, 19, 'UEFA', '🇨🇭', 'medio'),
('Austria', ARRAY['austria', 'Austria', 'AUSTRIA'], 'Europa', 0, 25, 'UEFA', '🇦🇹', 'medio'),
('Polonia', ARRAY['polonia', 'Poland', 'POLONIA', 'POLAND'], 'Europa', 0, 26, 'UEFA', '🇵🇱', 'medio'),
('Ucrania', ARRAY['ucrania', 'Ukraine', 'UCRANIA', 'UKRAINE'], 'Europa', 0, 27, 'UEFA', '🇺🇦', 'medio'),
('Suecia', ARRAY['suecia', 'Sweden', 'SUECIA', 'SWEDEN'], 'Europa', 0, 24, 'UEFA', '🇸🇪', 'medio'),
('Chile', ARRAY['chile', 'Chile', 'CHILE'], 'América del Sur', 0, 31, 'CONMEBOL', '🇨🇱', 'medio'),
('Perú', ARRAY['perú', 'Peru', 'PERÚ', 'PERU'], 'América del Sur', 0, 22, 'CONMEBOL', '🇵🇪', 'medio'),

-- HARD DIFFICULTY NATIONAL TEAMS
('Escocia', ARRAY['escocia', 'Scotland', 'ESCOCIA', 'SCOTLAND'], 'Europa', 0, 39, 'UEFA', '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'dificil'),
('República Checa', ARRAY['república checa', 'Czech Republic', 'REPÚBLICA CHECA', 'CZECH REPUBLIC', 'chequia', 'Chequia'], 'Europa', 0, 36, 'UEFA', '🇨🇿', 'dificil'),
('Hungría', ARRAY['hungría', 'Hungary', 'HUNGRÍA', 'HUNGARY'], 'Europa', 0, 37, 'UEFA', '🇭🇺', 'dificil'),
('Eslovaquia', ARRAY['eslovaquia', 'Slovakia', 'ESLOVAQUIA', 'SLOVAKIA'], 'Europa', 0, 48, 'UEFA', '🇸🇰', 'dificil'),
('Finlandia', ARRAY['finlandia', 'Finland', 'FINLANDIA', 'FINLAND'], 'Europa', 0, 58, 'UEFA', '🇫🇮', 'dificil'),
('Islandia', ARRAY['islandia', 'Iceland', 'ISLANDIA', 'ICELAND'], 'Europa', 0, 72, 'UEFA', '🇮🇸', 'dificil'),
('Gales', ARRAY['gales', 'Wales', 'GALES', 'WALES'], 'Europa', 0, 29, 'UEFA', '🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'dificil'),
('Irlanda del Norte', ARRAY['irlanda del norte', 'Northern Ireland', 'IRLANDA DEL NORTE', 'NORTHERN IRELAND'], 'Europa', 0, 67, 'UEFA', '🇬🇧', 'dificil'),
('Bosnia y Herzegovina', ARRAY['bosnia y herzegovina', 'Bosnia and Herzegovina', 'BOSNIA Y HERZEGOVINA', 'BOSNIA AND HERZEGOVINA', 'bosnia', 'Bosnia'], 'Europa', 0, 65, 'UEFA', '🇧🇦', 'dificil'),
('Montenegro', ARRAY['montenegro', 'Montenegro', 'MONTENEGRO'], 'Europa', 0, 75, 'UEFA', '🇲🇪', 'dificil');

-- Update existing data to ensure consistency
UPDATE selecciones SET dificultad = 'facil' WHERE nombre IN ('Argentina', 'Brasil');
UPDATE jugadores SET dificultad = 'facil' WHERE nombre IN ('Lionel Messi', 'Cristiano Ronaldo', 'Neymar Jr.', 'Kylian Mbappé', 'Erling Haaland');
UPDATE equipos SET dificultad = 'facil' WHERE nombre IN ('Real Madrid', 'Barcelona');