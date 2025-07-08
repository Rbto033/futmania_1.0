/*
  # Agregar más datos para Wordle de Jugadores y Equipos

  1. Cambios
    - Agregar más jugadores para todas las dificultades
    - Agregar más equipos para todas las dificultades
    - Incluir jugadores históricos y actuales
    - Incluir equipos de diferentes ligas

  2. Seguridad
    - Las tablas ya tienen RLS habilitado
    - No se necesitan cambios de seguridad
*/

-- Agregar más jugadores para Wordle
INSERT INTO wordle_jugadores (jugador_nombre, pistas, dificultad) 
SELECT * FROM (VALUES
  -- Más jugadores FÁCILES
  ('KANE', ARRAY['Delantero inglés muy goleador', 'Capitán de Inglaterra', 'Jugó en el Tottenham por muchos años', 'Se mudó al Bayern Munich en 2023', 'Uno de los mejores delanteros del mundo'], 'facil'),
  ('VINICIUS', ARRAY['Brasileño muy joven y rápido', 'Juega en el Real Madrid', 'Extremo izquierdo', 'Ganó la Champions League', 'Conocido por sus regates'], 'facil'),
  ('DEBRUYNE', ARRAY['Belga, uno de los mejores mediocampistas', 'Juega en el Manchester City', 'Famoso por sus pases y asistencias', 'Capitán de Bélgica', 'Pelirrojo y muy técnico'], 'facil'),
  ('VANDIJK', ARRAY['Holandés, defensa central', 'Capitán del Liverpool', 'Muy alto y fuerte', 'Uno de los mejores defensas del mundo', 'Líder de la defensa'], 'facil'),
  ('COURTOIS', ARRAY['Belga, portero muy alto', 'Juega en el Real Madrid', 'Ex Chelsea', 'Uno de los mejores porteros del mundo', 'Muy bueno en el juego aéreo'], 'facil'),
  ('GRIEZMANN', ARRAY['Francés, delantero versátil', 'Campeón del mundo con Francia', 'Jugó en el Atlético Madrid y Barcelona', 'Conocido por sus celebraciones', 'Muy técnico y inteligente'], 'facil'),
  ('SUAREZ', ARRAY['Uruguayo, delantero goleador', 'Jugó en Liverpool, Barcelona y Atlético', 'Compañero de Messi en Barcelona', 'Muy polémico pero efectivo', 'Uno de los mejores delanteros de su generación'], 'facil'),
  ('RAMOS', ARRAY['Español, defensa central', 'Leyenda del Real Madrid', 'Capitán de España', 'Muy bueno en el juego aéreo', 'Conocido por sus goles en momentos importantes'], 'facil'),

  -- Más jugadores MEDIO
  ('CASEMIRO', ARRAY['Brasileño, mediocampista defensivo', 'Jugó muchos años en el Real Madrid', 'Se mudó al Manchester United', 'Muy bueno en el juego aéreo', 'Especialista en recuperar balones'], 'medio'),
  ('KROOS', ARRAY['Alemán, mediocampista central', 'Leyenda del Real Madrid', 'Campeón del mundo con Alemania', 'Famoso por sus pases largos', 'Muy elegante con el balón'], 'medio'),
  ('KANTE', ARRAY['Francés, mediocampista defensivo', 'Campeón del mundo con Francia', 'Jugó en Leicester y Chelsea', 'Muy rápido y resistente', 'Especialista en interceptar'], 'medio'),
  ('OBLAK', ARRAY['Esloveno, portero del Atlético Madrid', 'Uno de los mejores porteros del mundo', 'Muy bueno en penales', 'Ha ganado múltiples Zamoras', 'Muy consistente'], 'medio'),
  ('IMMOBILE', ARRAY['Italiano, delantero de la Lazio', 'Campeón de Europa con Italia', 'Muy goleador en la Serie A', 'Ganó la Bota de Oro', 'Especialista en el área'], 'medio'),
  ('CHIESA', ARRAY['Italiano, extremo de la Juventus', 'Hijo de un exfutbolista', 'Muy rápido y técnico', 'Internacional con Italia', 'Puede jugar en ambas bandas'], 'medio'),
  ('MOUNT', ARRAY['Inglés, mediocampista del Chelsea', 'Canterano del Chelsea', 'Internacional con Inglaterra', 'Muy versátil', 'Puede jugar en varias posiciones'], 'medio'),
  ('FODEN', ARRAY['Inglés, mediocampista del Manchester City', 'Canterano del City', 'Muy joven pero ya establecido', 'Internacional con Inglaterra', 'Muy técnico y rápido'], 'medio'),
  ('RASHFORD', ARRAY['Inglés, delantero del Manchester United', 'Canterano del United', 'Muy rápido', 'Internacional con Inglaterra', 'Puede jugar en varias posiciones ofensivas'], 'medio'),
  ('STERLING', ARRAY['Inglés, extremo', 'Jugó en Manchester City y Chelsea', 'Muy rápido', 'Internacional con Inglaterra', 'Conocido por sus regates'], 'medio'),

  -- Más jugadores DIFÍCILES
  ('TCHOUAMENI', ARRAY['Francés, mediocampista del Real Madrid', 'Llegó desde el Mónaco', 'Muy joven pero ya internacional', 'Mediocampista defensivo', 'Gran físico y técnica'], 'dificil'),
  ('CAMAVINGA', ARRAY['Francés, mediocampista del Real Madrid', 'Llegó desde el Rennes', 'Muy joven', 'Debutó muy joven con Francia', 'Muy versátil'], 'dificil'),
  ('WIRTZ', ARRAY['Alemán, mediocampista del Bayer Leverkusen', 'Muy joven promesa', 'Mediocampista ofensivo', 'Internacional con Alemania', 'Muy técnico'], 'dificil'),
  ('MUSIALA', ARRAY['Alemán, mediocampista del Bayern Munich', 'Muy joven', 'Nació en Alemania pero creció en Inglaterra', 'Eligió Alemania sobre Inglaterra', 'Muy hábil con el balón'], 'dificil'),
  ('SAKA', ARRAY['Inglés, extremo del Arsenal', 'Canterano del Arsenal', 'Muy joven pero ya titular', 'Internacional con Inglaterra', 'Puede jugar en ambas bandas'], 'dificil'),
  ('RICE', ARRAY['Inglés, mediocampista del Arsenal', 'Ex West Ham', 'Capitán del West Ham antes de irse', 'Mediocampista defensivo', 'Fichaje récord del Arsenal'], 'dificil'),
  ('OSIMHEN', ARRAY['Nigeriano, delantero del Napoli', 'Campeón de la Serie A', 'Muy rápido y fuerte', 'Uno de los mejores delanteros africanos', 'Muy bueno en el juego aéreo'], 'dificil'),
  ('KVARA', ARRAY['Georgiano, extremo del Napoli', 'Muy joven', 'Muy hábil en el regate', 'Revelación en la Serie A', 'Apodado "Kvara"'], 'dificil'),
  ('DAVIES', ARRAY['Canadiense, lateral del Bayern Munich', 'Muy rápido', 'Surgió de la MLS', 'Lateral izquierdo', 'Una de las promesas de Norteamérica'], 'dificil'),
  ('BARELLA', ARRAY['Italiano, mediocampista del Inter', 'Titular en la selección italiana', 'Muy técnico', 'Mediocampista central', 'Uno de los mejores jóvenes de Italia'], 'dificil'),
  ('LAUTARO', ARRAY['Argentino, delantero del Inter', 'Campeón del mundo con Argentina', 'Compañero de Messi en la selección', 'Muy goleador', 'Apodado "El Toro"'], 'dificil'),
  ('MARTINEZ', ARRAY['Argentino, portero del Aston Villa', 'Campeón del mundo con Argentina', 'Héroe en la final del Mundial', 'Muy bueno en penales', 'Apodado "Dibu"'], 'dificil')
) AS v(jugador_nombre, pistas, dificultad)
WHERE NOT EXISTS (
  SELECT 1 FROM wordle_jugadores WHERE jugador_nombre = v.jugador_nombre
);

-- Agregar más equipos para Wordle
INSERT INTO wordle_equipos (equipo_nombre, pistas, dificultad) 
SELECT * FROM (VALUES
  -- Más equipos FÁCILES
  ('CITY', ARRAY['Club inglés de Manchester', 'Colores celeste y blanco', 'Juega en el Etihad Stadium', 'Ha ganado múltiples Premier League', 'Dirigido por Pep Guardiola'], 'facil'),
  ('UNITED', ARRAY['Club inglés de Manchester', 'Conocido como "Red Devils"', 'Juega en Old Trafford', 'Uno de los clubes más exitosos de Inglaterra', 'Colores rojo y blanco'], 'facil'),
  ('TOTTENHAM', ARRAY['Club inglés de Londres', 'Conocido como "Spurs"', 'Colores blanco y azul marino', 'Juega en un estadio nuevo', 'Rival del Arsenal'], 'facil'),
  ('MILAN', ARRAY['Club italiano histórico', 'Conocido como "Rossoneri"', 'Colores rojo y negro', 'Juega en San Siro', 'Ha ganado múltiples Champions League'], 'facil'),
  ('INTER', ARRAY['Club italiano de Milán', 'Conocido como "Nerazzurri"', 'Colores azul y negro', 'Comparte estadio con el Milan', 'Rival del Milan'], 'facil'),
  ('ROMA', ARRAY['Club italiano de la capital', 'Conocido como "Giallorossi"', 'Colores rojo y amarillo', 'Juega en el Estadio Olímpico', 'Uno de los grandes de Italia'], 'facil'),
  ('VALENCIA', ARRAY['Club español', 'Conocido como "Los Che"', 'Colores blanco y negro', 'Juega en Mestalla', 'Ha ganado múltiples títulos'], 'facil'),
  ('PORTO', ARRAY['Club portugués', 'Conocido como "Dragões"', 'Colores azul y blanco', 'Ha ganado Champions League', 'Uno de los grandes de Portugal'], 'facil'),

  -- Más equipos MEDIO
  ('LEVERKUSEN', ARRAY['Club alemán', 'Conocido como "Die Werkself"', 'Colores rojo y negro', 'Juega en la BayArena', 'Famoso por desarrollar jóvenes'], 'medio'),
  ('LEIPZIG', ARRAY['Club alemán relativamente nuevo', 'Colores rojo y blanco', 'Juega en Red Bull Arena', 'Ha crecido rápidamente', 'Conocido como RB Leipzig'], 'medio'),
  ('FRANKFURT', ARRAY['Club alemán', 'Conocido como "Die Adler"', 'Colores rojo, negro y blanco', 'Ganó la Europa League', 'Juega en Deutsche Bank Park'], 'medio'),
  ('VILLARREAL', ARRAY['Club español', 'Conocido como "Submarino Amarillo"', 'Color amarillo característico', 'Ha llegado a finales europeas', 'Juega en el Estadio de la Cerámica'], 'medio'),
  ('SOCIEDAD', ARRAY['Club español del País Vasco', 'Conocido como "La Real"', 'Colores azul y blanco', 'Juega en San Sebastián', 'Ha ganado múltiples títulos'], 'medio'),
  ('FIORENTINA', ARRAY['Club italiano de Florencia', 'Conocido como "Viola"', 'Color violeta característico', 'Juega en el Artemio Franchi', 'Uno de los históricos de Italia'], 'medio'),
  ('BENFICA', ARRAY['Club portugués', 'Conocido como "Águias"', 'Colores rojo y blanco', 'Juega en el Estadio da Luz', 'Uno de los grandes de Portugal'], 'medio'),
  ('SPORTING', ARRAY['Club portugués de Lisboa', 'Conocido como "Leões"', 'Color verde característico', 'Rival del Benfica', 'Ha formado grandes jugadores'], 'medio'),
  ('AJAX', ARRAY['Club holandés de Ámsterdam', 'Famoso por su cantera', 'Colores rojo y blanco', 'Ha ganado múltiples Champions League', 'Conocido por su estilo de juego'], 'medio'),
  ('PSV', ARRAY['Club holandés de Eindhoven', 'Colores rojo y blanco', 'Rival del Ajax', 'Ha ganado múltiples títulos', 'Conocido por desarrollar talentos'], 'medio'),

  -- Más equipos DIFÍCILES
  ('GETAFE', ARRAY['Club español de Madrid', 'Colores azul', 'Juega en el Coliseum Alfonso Pérez', 'Conocido por su juego defensivo', 'Ha jugado en Europa'], 'dificil'),
  ('CELTA', ARRAY['Club español de Galicia', 'Colores celeste', 'Juega en Balaídos', 'Ha revelado grandes jugadores', 'Conocido como "Os Celestes"'], 'dificil'),
  ('ESPANYOL', ARRAY['Club español de Barcelona', 'Rival del Barcelona', 'Colores azul y blanco', 'Conocido como "Periquitos"', 'Ha tenido altibajos'], 'dificil'),
  ('SASSUOLO', ARRAY['Club italiano', 'Colores verde y negro', 'Juega en el Mapei Stadium', 'Conocido por su juego ofensivo', 'Ha revelado muchos talentos'], 'dificil'),
  ('UDINESE', ARRAY['Club italiano', 'Colores blanco y negro', 'Juega en Udine', 'Conocido por fichar jugadores sudamericanos', 'Ha formado grandes jugadores'], 'dificil'),
  ('TORINO', ARRAY['Club italiano de Turín', 'Colores granate', 'Rival de la Juventus', 'Conocido como "Il Toro"', 'Uno de los históricos de Italia'], 'dificil'),
  ('MAINZ', ARRAY['Club alemán', 'Colores rojo y blanco', 'Juega en la Bundesliga', 'Ha formado buenos jugadores', 'Conocido por su trabajo en cantera'], 'dificil'),
  ('FREIBURG', ARRAY['Club alemán', 'Colores rojo y blanco', 'Juega en el Europa-Park Stadion', 'Conocido por su buen trabajo', 'Siempre compite bien'], 'dificil'),
  ('UNION', ARRAY['Club alemán de Berlín', 'Colores rojo y blanco', 'Juega en un estadio único', 'Ha ascendido recientemente', 'Conocido por su afición'], 'dificil'),
  ('BRIGHTON', ARRAY['Club inglés', 'Colores azul y blanco', 'Juega en el Amex Stadium', 'Ha ascendido a la Premier League', 'Conocido por su buen fútbol'], 'dificil'),
  ('BRENTFORD', ARRAY['Club inglés de Londres', 'Colores rojo y blanco', 'Ascendió recientemente a Premier League', 'Juega en un estadio pequeño', 'Conocido por su análisis de datos'], 'dificil'),
  ('WOLVES', ARRAY['Club inglés', 'Colores dorado y negro', 'Conocido como "Wolves"', 'Ha tenido jugadores portugueses', 'Juega en Molineux'], 'dificil')
) AS v(equipo_nombre, pistas, dificultad)
WHERE NOT EXISTS (
  SELECT 1 FROM wordle_equipos WHERE equipo_nombre = v.equipo_nombre
);