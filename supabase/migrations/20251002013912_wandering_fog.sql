/*
  # Assign Logo URLs to Teams and National Teams

  1. Updates
    - Update `equipos` table with logo URLs for team logos
    - Update `selecciones` table with logo URLs for national team logos
    - Update `jugadores` table with avatar URLs for player photos
    - Update `jugadores_retro` table with avatar URLs for legend photos
    - Update `estadios` table with image URLs for stadium photos

  2. Image Sources
    - Using publicly available logo and image URLs
    - High quality images from reliable sources
*/

-- Update team logos (equipos)
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Real-Madrid-Logo.png' WHERE nombre = 'Real Madrid';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Barcelona-Logo.png' WHERE nombre = 'Barcelona';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Manchester-United-Logo.png' WHERE nombre = 'Manchester United';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Bayern-Munich-Logo.png' WHERE nombre = 'Bayern Munich';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Liverpool-Logo.png' WHERE nombre = 'Liverpool';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Manchester-City-Logo.png' WHERE nombre = 'Manchester City';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Chelsea-Logo.png' WHERE nombre = 'Chelsea';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Arsenal-Logo.png' WHERE nombre = 'Arsenal';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Paris-Saint-Germain-Logo.png' WHERE nombre = 'Paris Saint-Germain';
UPDATE equipos SET logo_url = 'https://logos-world.net/wp-content/uploads/2020/06/Juventus-Logo.png' WHERE nombre = 'Juventus';

-- Update national team logos (selecciones)
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/en/0/05/Flag_of_Brazil.svg' WHERE nombre = 'Brasil';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg' WHERE nombre = 'Argentina';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/en/b/ba/Flag_of_Germany.svg' WHERE nombre = 'Alemania';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg' WHERE nombre = 'Francia';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg' WHERE nombre = 'Inglaterra';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/en/9/9a/Flag_of_Spain.svg' WHERE nombre = 'España';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/en/0/03/Flag_of_Italy.svg' WHERE nombre = 'Italia';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/en/2/20/Flag_of_the_Netherlands.svg' WHERE nombre = 'Países Bajos';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/en/f/f3/Flag_of_Russia.svg' WHERE nombre = 'Rusia';
UPDATE selecciones SET logo_url = 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Portugal.svg' WHERE nombre = 'Portugal';

-- Update player avatars (jugadores)
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/158/023/25_120.png' WHERE nombre = 'Lionel Messi';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/020/801/25_120.png' WHERE nombre = 'Cristiano Ronaldo';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/231/747/25_120.png' WHERE nombre = 'Kylian Mbappé';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/239/085/25_120.png' WHERE nombre = 'Erling Haaland';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/200/389/25_120.png' WHERE nombre = 'Kevin De Bruyne';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/188/545/25_120.png' WHERE nombre = 'Robert Lewandowski';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/192/985/25_120.png' WHERE nombre = 'Karim Benzema';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/190/871/25_120.png' WHERE nombre = 'Neymar Jr';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/231/443/25_120.png' WHERE nombre = 'Vinícius Jr';
UPDATE jugadores SET avatar_url = 'https://cdn.sofifa.net/players/209/331/25_120.png' WHERE nombre = 'Luka Modrić';

-- Update retro player avatars (jugadores_retro)
UPDATE jugadores_retro SET avatar_url = 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Pele_con_brasil.jpg' WHERE nombre = 'Pelé';
UPDATE jugadores_retro SET avatar_url = 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Maradona-Mundial_1986-Final.jpg' WHERE nombre = 'Diego Maradona';
UPDATE jugadores_retro SET avatar_url = 'https://upload.wikimedia.org/wikipedia/commons/0/0e/Johan_Cruyff_1974c.jpg' WHERE nombre = 'Johan Cruyff';
UPDATE jugadores_retro SET avatar_url = 'https://upload.wikimedia.org/wikipedia/commons/f/f5/Franz_Beckenbauer.jpg' WHERE nombre = 'Franz Beckenbauer';
UPDATE jugadores_retro SET avatar_url = 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Alfredo_Di_Stefano_1963.jpg' WHERE nombre = 'Alfredo Di Stéfano';
UPDATE jugadores_retro SET avatar_url = 'https://upload.wikimedia.org/wikipedia/commons/1/14/Zinedine_Zidane_2008.jpg' WHERE nombre = 'Zinedine Zidane';
UPDATE jugadores_retro SET avatar_url = 'https://upload.wikimedia.org/wikipedia/commons/d/d3/Ronaldinho_2017.jpg' WHERE nombre = 'Ronaldinho';
UPDATE jugadores_retro SET avatar_url = 'https://upload.wikimedia.org/wikipedia/commons/8/8c/Michel_Platini_1987.jpg' WHERE nombre = 'Michel Platini';

-- Update stadium images (estadios)
UPDATE estadios SET imagen_url = 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Camp_Nou_aerial_view_2011.jpg' WHERE nombre = 'Camp Nou';
UPDATE estadios SET imagen_url = 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Estadio_Santiago_Bernab%C3%A9u_2016.jpg' WHERE nombre = 'Santiago Bernabéu';
UPDATE estadios SET imagen_url = 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Old_Trafford_inside_20060726_1.jpg' WHERE nombre = 'Old Trafford';
UPDATE estadios SET imagen_url = 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Allianz_Arena_Pahu.jpg' WHERE nombre = 'Allianz Arena';
UPDATE estadios SET imagen_url = 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Anfield_Road_End.jpg' WHERE nombre = 'Anfield';
UPDATE estadios SET imagen_url = 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Etihad_Stadium_%28Manchester%29.jpg' WHERE nombre = 'Etihad Stadium';
UPDATE estadios SET imagen_url = 'https://upload.wikimedia.org/wikipedia/commons/5/58/Stamford_Bridge_Clear_Skies.JPG' WHERE nombre = 'Stamford Bridge';
UPDATE estadios SET imagen_url = 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Emirates_Stadium_-_East_stand_Club_Level.jpg' WHERE nombre = 'Emirates Stadium';