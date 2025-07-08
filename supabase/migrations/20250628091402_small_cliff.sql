/*
  # Expand equipos table with more teams for Fast Formation

  1. Changes
    - Add more club teams for different difficulties
    - Include teams from various leagues and countries
    - Ensure good distribution for formation challenges

  2. Security
    - Table already has RLS enabled
    - No security changes needed
*/

-- Insert additional teams for Fast Formation game
INSERT INTO equipos (nombre, respuestas_correctas, pais, liga, fundado, colores, estadio, emoji, dificultad) VALUES

-- Fácil (equipos muy conocidos)
('Liverpool', ARRAY['liverpool', 'liverpool fc', 'the reds'], 'Inglaterra', 'Premier League', 1892, ARRAY['Rojo', 'Blanco'], 'Anfield', '🔴', 'facil'),
('Chelsea', ARRAY['chelsea', 'chelsea fc', 'the blues'], 'Inglaterra', 'Premier League', 1905, ARRAY['Azul', 'Blanco'], 'Stamford Bridge', '🔵', 'facil'),
('Arsenal', ARRAY['arsenal', 'arsenal fc', 'gunners'], 'Inglaterra', 'Premier League', 1886, ARRAY['Rojo', 'Blanco'], 'Emirates Stadium', '🔴', 'facil'),
('Juventus', ARRAY['juventus', 'juve', 'la vecchia signora'], 'Italia', 'Serie A', 1897, ARRAY['Blanco', 'Negro'], 'Allianz Stadium', '⚪', 'facil'),
('AC Milan', ARRAY['milan', 'ac milan', 'rossoneri'], 'Italia', 'Serie A', 1899, ARRAY['Rojo', 'Negro'], 'San Siro', '🔴', 'facil'),

-- Medio
('Borussia Dortmund', ARRAY['dortmund', 'borussia dortmund', 'bvb'], 'Alemania', 'Bundesliga', 1909, ARRAY['Amarillo', 'Negro'], 'Signal Iduna Park', '🟡', 'medio'),
('Atlético Madrid', ARRAY['atletico madrid', 'atletico', 'atleti'], 'España', 'La Liga', 1903, ARRAY['Rojo', 'Blanco'], 'Wanda Metropolitano', '🔴', 'medio'),
('Inter Milan', ARRAY['inter', 'inter milan', 'internazionale'], 'Italia', 'Serie A', 1908, ARRAY['Azul', 'Negro'], 'San Siro', '🔵', 'medio'),
('Napoli', ARRAY['napoli', 'ssc napoli'], 'Italia', 'Serie A', 1926, ARRAY['Azul'], 'Stadio Diego Armando Maradona', '🔵', 'medio'),
('Sevilla', ARRAY['sevilla', 'sevilla fc'], 'España', 'La Liga', 1890, ARRAY['Blanco', 'Rojo'], 'Ramón Sánchez-Pizjuán', '⚪', 'medio'),

-- Difícil
('Real Sociedad', ARRAY['real sociedad', 'la real'], 'España', 'La Liga', 1909, ARRAY['Azul', 'Blanco'], 'Reale Arena', '🔵', 'dificil'),
('Atalanta', ARRAY['atalanta', 'atalanta bc'], 'Italia', 'Serie A', 1907, ARRAY['Azul', 'Negro'], 'Gewiss Stadium', '🔵', 'dificil'),
('Eintracht Frankfurt', ARRAY['eintracht frankfurt', 'frankfurt'], 'Alemania', 'Bundesliga', 1899, ARRAY['Rojo', 'Negro', 'Blanco'], 'Deutsche Bank Park', '🔴', 'dificil'),
('Real Betis', ARRAY['betis', 'real betis'], 'España', 'La Liga', 1907, ARRAY['Verde', 'Blanco'], 'Benito Villamarín', '🟢', 'dificil'),
('Fiorentina', ARRAY['fiorentina', 'viola'], 'Italia', 'Serie A', 1926, ARRAY['Violeta'], 'Stadio Artemio Franchi', '🟣', 'dificil'),

-- Más equipos fáciles
('Tottenham', ARRAY['tottenham', 'spurs', 'tottenham hotspur'], 'Inglaterra', 'Premier League', 1882, ARRAY['Blanco', 'Azul marino'], 'Tottenham Hotspur Stadium', '⚪', 'facil'),
('AS Roma', ARRAY['roma', 'as roma', 'giallorossi'], 'Italia', 'Serie A', 1927, ARRAY['Rojo', 'Amarillo'], 'Stadio Olimpico', '🔴', 'facil'),

-- Más equipos medio
('Valencia', ARRAY['valencia', 'valencia cf'], 'España', 'La Liga', 1919, ARRAY['Blanco', 'Negro'], 'Mestalla', '⚪', 'medio'),
('Villarreal', ARRAY['villarreal', 'submarino amarillo'], 'España', 'La Liga', 1923, ARRAY['Amarillo'], 'Estadio de la Cerámica', '🟡', 'medio'),
('Lazio', ARRAY['lazio', 'ss lazio'], 'Italia', 'Serie A', 1900, ARRAY['Celeste', 'Blanco'], 'Stadio Olimpico', '🔵', 'medio'),

-- Más equipos difíciles
('Celta de Vigo', ARRAY['celta', 'celta de vigo'], 'España', 'La Liga', 1923, ARRAY['Celeste'], 'Balaídos', '🔵', 'dificil'),
('Sassuolo', ARRAY['sassuolo', 'us sassuolo'], 'Italia', 'Serie A', 1920, ARRAY['Verde', 'Negro'], 'Mapei Stadium', '🟢', 'dificil'),
('Union Berlin', ARRAY['union berlin', 'fc union berlin'], 'Alemania', 'Bundesliga', 1966, ARRAY['Rojo', 'Blanco'], 'Stadion An der Alten Försterei', '🔴', 'dificil');