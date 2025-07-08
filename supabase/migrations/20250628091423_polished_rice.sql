/*
  # Expand selecciones table with more national teams for Fast Formation

  1. Changes
    - Add more national teams for different difficulties
    - Include teams from various confederations
    - Ensure good distribution for formation challenges

  2. Security
    - Table already has RLS enabled
    - No security changes needed
*/

-- Insert additional national teams for Fast Formation game
INSERT INTO selecciones (nombre, respuestas_correctas, continente, copas_mundo, ranking_fifa, confederacion, bandera_emoji, dificultad) VALUES

-- Fácil (selecciones muy conocidas)
('Italia', ARRAY['italia', 'italy'], 'Europa', 4, 7, 'UEFA', '🇮🇹', 'facil'),
('Inglaterra', ARRAY['inglaterra', 'england'], 'Europa', 1, 5, 'UEFA', '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'facil'),
('España', ARRAY['españa', 'spain'], 'Europa', 1, 6, 'UEFA', '🇪🇸', 'facil'),
('Portugal', ARRAY['portugal'], 'Europa', 0, 9, 'UEFA', '🇵🇹', 'facil'),
('Países Bajos', ARRAY['paises bajos', 'holanda', 'netherlands'], 'Europa', 0, 8, 'UEFA', '🇳🇱', 'facil'),

-- Medio
('Colombia', ARRAY['colombia'], 'América del Sur', 0, 12, 'CONMEBOL', '🇨🇴', 'medio'),
('México', ARRAY['mexico', 'méxico'], 'América del Norte', 0, 15, 'CONCACAF', '🇲🇽', 'medio'),
('Bélgica', ARRAY['belgica', 'belgium'], 'Europa', 0, 4, 'UEFA', '🇧🇪', 'medio'),
('Croacia', ARRAY['croacia', 'croatia'], 'Europa', 0, 10, 'UEFA', '🇭🇷', 'medio'),
('Dinamarca', ARRAY['dinamarca', 'denmark'], 'Europa', 0, 18, 'UEFA', '🇩🇰', 'medio'),

-- Difícil
('Senegal', ARRAY['senegal'], 'África', 0, 20, 'CAF', '🇸🇳', 'dificil'),
('Marruecos', ARRAY['marruecos', 'morocco'], 'África', 0, 13, 'CAF', '🇲🇦', 'dificil'),
('Japón', ARRAY['japon', 'japan'], 'Asia', 0, 23, 'AFC', '🇯🇵', 'dificil'),
('Corea del Sur', ARRAY['corea del sur', 'south korea'], 'Asia', 0, 28, 'AFC', '🇰🇷', 'dificil'),
('Australia', ARRAY['australia'], 'Oceanía', 0, 25, 'AFC', '🇦🇺', 'dificil'),

-- Más selecciones fáciles
('Chile', ARRAY['chile'], 'América del Sur', 0, 31, 'CONMEBOL', '🇨🇱', 'facil'),
('Perú', ARRAY['peru', 'perú'], 'América del Sur', 0, 22, 'CONMEBOL', '🇵🇪', 'facil'),

-- Más selecciones medio
('Suiza', ARRAY['suiza', 'switzerland'], 'Europa', 0, 14, 'UEFA', '🇨🇭', 'medio'),
('Austria', ARRAY['austria'], 'Europa', 0, 26, 'UEFA', '🇦🇹', 'medio'),
('Suecia', ARRAY['suecia', 'sweden'], 'Europa', 0, 24, 'UEFA', '🇸🇪', 'medio'),
('Polonia', ARRAY['polonia', 'poland'], 'Europa', 0, 29, 'UEFA', '🇵🇱', 'medio'),
('República Checa', ARRAY['republica checa', 'czech republic'], 'Europa', 0, 33, 'UEFA', '🇨🇿', 'medio'),

-- Más selecciones difíciles
('Túnez', ARRAY['tunez', 'tunisia'], 'África', 0, 30, 'CAF', '🇹🇳', 'dificil'),
('Ghana', ARRAY['ghana'], 'África', 0, 61, 'CAF', '🇬🇭', 'dificil'),
('Nigeria', ARRAY['nigeria'], 'África', 0, 42, 'CAF', '🇳🇬', 'dificil'),
('Camerún', ARRAY['camerun', 'cameroon'], 'África', 0, 51, 'CAF', '🇨🇲', 'dificil'),
('Costa Rica', ARRAY['costa rica'], 'América del Norte', 0, 52, 'CONCACAF', '🇨🇷', 'dificil'),
('Ecuador', ARRAY['ecuador'], 'América del Sur', 0, 37, 'CONMEBOL', '🇪🇨', 'dificil'),
('Canadá', ARRAY['canada', 'canadá'], 'América del Norte', 0, 41, 'CONCACAF', '🇨🇦', 'dificil'),
('Irán', ARRAY['iran', 'irán'], 'Asia', 0, 21, 'AFC', '🇮🇷', 'dificil');