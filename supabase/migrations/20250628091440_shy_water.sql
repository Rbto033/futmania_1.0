/*
  # Expand jugadores table with more players for Player Comparison

  1. Changes
    - Add more current players for different difficulties
    - Include players from various positions and leagues
    - Ensure good distribution for comparison challenges

  2. Security
    - Table already has RLS enabled
    - No security changes needed
*/

-- Insert additional current players for Player Comparison game
INSERT INTO jugadores (nombre, respuestas_correctas, posicion, nacionalidad, club_actual, fecha_nacimiento, pistas, dificultad) VALUES

-- Fácil (jugadores muy conocidos)
('Kylian Mbappé', ARRAY['mbappe', 'kylian mbappe', 'mbappé'], 'Delantero', 'Francia', 'Real Madrid', '1998-12-20', ARRAY['Uno de los jugadores más rápidos del mundo', 'Ganó el Mundial 2018 con Francia', 'Fichó por el Real Madrid en 2024', 'Famoso por su velocidad y goles'], 'facil'),
('Erling Haaland', ARRAY['haaland', 'erling haaland'], 'Delantero', 'Noruega', 'Manchester City', '2000-07-21', ARRAY['Máquina de hacer goles', 'Hijo de un exfutbolista profesional', 'Juega en el Manchester City', 'Conocido por su físico imponente'], 'facil'),
('Kevin De Bruyne', ARRAY['de bruyne', 'kevin de bruyne'], 'Mediocampista', 'Bélgica', 'Manchester City', '1991-06-28', ARRAY['Uno de los mejores pasadores del mundo', 'Capitán de Bélgica', 'Juega en el Manchester City', 'Famoso por sus asistencias'], 'facil'),
('Virgil van Dijk', ARRAY['van dijk', 'virgil van dijk'], 'Defensa', 'Países Bajos', 'Liverpool', '1991-07-08', ARRAY['Uno de los mejores defensas centrales', 'Capitán del Liverpool', 'Muy alto y fuerte en el juego aéreo', 'Líder de la defensa holandesa'], 'facil'),
('Luka Modrić', ARRAY['modric', 'luka modric'], 'Mediocampista', 'Croacia', 'Real Madrid', '1985-09-09', ARRAY['Ganador del Balón de Oro 2018', 'Capitán de Croacia', 'Leyenda del Real Madrid', 'Subcampeón del mundo en 2018'], 'facil'),

-- Medio
('Pedri', ARRAY['pedri', 'pedro gonzalez'], 'Mediocampista', 'España', 'FC Barcelona', '2002-11-25', ARRAY['Joven promesa del fútbol español', 'Juega en el FC Barcelona', 'Ganó el Golden Boy 2021', 'Mediocampista muy técnico'], 'medio'),
('Jamal Musiala', ARRAY['musiala', 'jamal musiala'], 'Mediocampista', 'Alemania', 'Bayern Munich', '2003-02-26', ARRAY['Joven talento alemán', 'Juega en el Bayern Munich', 'Muy hábil con el balón', 'Puede jugar en varias posiciones'], 'medio'),
('Rafael Leão', ARRAY['leao', 'rafael leao'], 'Delantero', 'Portugal', 'AC Milan', '1999-06-10', ARRAY['Extremo muy rápido', 'Juega en el AC Milan', 'Internacional con Portugal', 'Conocido por sus regates'], 'medio'),
('Declan Rice', ARRAY['rice', 'declan rice'], 'Mediocampista', 'Inglaterra', 'Arsenal', '1999-01-14', ARRAY['Mediocampista defensivo inglés', 'Capitán del West Ham antes de fichar por el Arsenal', 'Muy importante para Inglaterra', 'Fichaje récord del Arsenal'], 'medio'),
('Victor Osimhen', ARRAY['osimhen', 'victor osimhen'], 'Delantero', 'Nigeria', 'Galatasaray', '1998-12-29', ARRAY['Delantero nigeriano muy potente', 'Campeón de la Serie A con el Napoli', 'Uno de los mejores delanteros africanos', 'Conocido por su velocidad y fuerza'], 'medio'),

-- Difícil
('Aurélien Tchouaméni', ARRAY['tchouameni', 'aurelien tchouameni'], 'Mediocampista', 'Francia', 'Real Madrid', '2000-01-27', ARRAY['Mediocampista defensivo francés', 'Fichó por el Real Madrid desde el Mónaco', 'Internacional con Francia', 'Muy bueno en el juego aéreo'], 'dificil'),
('Gavi', ARRAY['gavi', 'pablo gavira'], 'Mediocampista', 'España', 'FC Barcelona', '2004-08-05', ARRAY['Uno de los jugadores más jóvenes en debutar con España', 'Canterano del FC Barcelona', 'Mediocampista muy dinámico', 'Ganó el Golden Boy 2022'], 'dificil'),
('Enzo Fernández', ARRAY['enzo fernandez', 'enzo'], 'Mediocampista', 'Argentina', 'Chelsea', '2001-01-17', ARRAY['Mediocampista argentino', 'Campeón del mundo con Argentina', 'Fichó por el Chelsea por una cifra récord', 'Mejor jugador joven del Mundial 2022'], 'dificil'),
('Joško Gvardiol', ARRAY['gvardiol', 'josko gvardiol'], 'Defensa', 'Croacia', 'Manchester City', '2002-01-23', ARRAY['Defensa central croata', 'Juega en el Manchester City', 'Muy bueno saliendo con el balón', 'Una de las promesas defensivas de Europa'], 'dificil'),
('Khvicha Kvaratskhelia', ARRAY['kvaratskhelia', 'kvara'], 'Extremo', 'Georgia', 'Napoli', '2001-02-12', ARRAY['Extremo georgiano', 'Juega en el Napoli', 'Muy hábil en el regate', 'Apodado "Kvara"'], 'dificil'),

-- Más jugadores fáciles
('Sadio Mané', ARRAY['mane', 'sadio mane'], 'Delantero', 'Senegal', 'Al Nassr', '1992-04-10', ARRAY['Extremo senegalés muy rápido', 'Exjugador del Liverpool', 'Campeón de África con Senegal', 'Conocido por su velocidad'], 'facil'),
('N''Golo Kanté', ARRAY['kante', 'ngolo kante'], 'Mediocampista', 'Francia', 'Al-Ittihad', '1991-03-29', ARRAY['Mediocampista defensivo francés', 'Campeón del mundo con Francia', 'Exjugador del Chelsea', 'Famoso por su resistencia'], 'facil'),

-- Más jugadores medio
('Bukayo Saka', ARRAY['saka', 'bukayo saka'], 'Extremo', 'Inglaterra', 'Arsenal', '2001-09-05', ARRAY['Extremo inglés del Arsenal', 'Canterano del Arsenal', 'Internacional con Inglaterra', 'Muy versátil en ataque'], 'medio'),
('Federico Chiesa', ARRAY['chiesa', 'federico chiesa'], 'Extremo', 'Italia', 'Liverpool', '1997-10-25', ARRAY['Extremo italiano', 'Hijo de un exfutbolista', 'Juega en el Liverpool', 'Muy rápido y técnico'], 'medio'),

-- Más jugadores difíciles
('Florian Wirtz', ARRAY['wirtz', 'florian wirtz'], 'Mediocampista', 'Alemania', 'Bayer Leverkusen', '2003-05-03', ARRAY['Joven promesa alemana', 'Juega en el Bayer Leverkusen', 'Mediocampista ofensivo muy técnico', 'Una de las mayores promesas del fútbol alemán'], 'dificil'),
('Eduardo Camavinga', ARRAY['camavinga', 'eduardo camavinga'], 'Mediocampista', 'Francia', 'Real Madrid', '2002-11-10', ARRAY['Mediocampista francés muy joven', 'Juega en el Real Madrid', 'Debutó muy joven con Francia', 'Muy dinámico y versátil'], 'dificil');