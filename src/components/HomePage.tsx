import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Users, Shield, Flag, Target, TrendingUp, TrendingDown, MapPin, BarChart3, Zap, History, User, Clock } from 'lucide-react';
import { localStorageService } from '../services/localStorage';

const HomePage: React.FC = () => {
  const [playedToday, setPlayedToday] = useState<string[]>([]);
  const [todayResults, setTodayResults] = useState<{ game: string; won: boolean; score: number }[]>([]);
  const [todayStats, setTodayStats] = useState({ wins: 0, losses: 0, total: 0 });

  useEffect(() => {
    // Get games played today
    const gamesPlayedToday = localStorageService.getTodayGames();
    setPlayedToday(gamesPlayedToday);
    
    // Get today's results
    const results = localStorageService.getTodayResults();
    setTodayResults(results);
    
    // Get today's stats
    const stats = localStorageService.getTodayStats();
    setTodayStats(stats);
  }, []);

  const games = [
    {
      id: 'quiz',
      title: 'Quiz de Fútbol',
      description: 'Pon a prueba tus conocimientos sobre el mundo del fútbol',
      icon: Trophy,
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700',
      path: '/quiz',
      badge: 'Conocimiento',
      difficulty: 'Medio',
      seoKeywords: 'quiz de fútbol, trivia de fútbol, preguntas de fútbol'
    },
    {
      id: 'guess-player',
      title: 'Adivina el Jugador',
      description: 'Descubre qué jugador se esconde detrás de las pistas',
      icon: Users,
      color: 'from-purple-500 to-purple-600',
      hoverColor: 'hover:from-purple-600 hover:to-purple-700',
      path: '/guess-player',
      badge: 'Deducción',
      difficulty: 'Fácil',
      seoKeywords: 'adivina el jugador de fútbol, quién es el jugador, juego de adivinar futbolistas'
    },
    {
      id: 'guess-team',
      title: 'Escudos de Equipos',
      description: 'Reconoce los escudos de los equipos más famosos',
      icon: Shield,
      color: 'from-orange-500 to-orange-600',
      hoverColor: 'hover:from-orange-600 hover:to-orange-700',
      path: '/guess-team',
      badge: 'Visual',
      difficulty: 'Fácil',
      seoKeywords: 'escudos de equipos, adivinar equipos de fútbol, logos de fútbol'
    },
    {
      id: 'guess-national',
      title: 'Escudos de Selecciones',
      description: 'Identifica los escudos de las selecciones nacionales',
      icon: Flag,
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700',
      path: '/guess-national',
      badge: 'Mundial',
      difficulty: 'Medio',
      seoKeywords: 'escudos de selecciones, banderas de fútbol, selecciones nacionales'
    },
    {
      id: 'guess-stadium',
      title: 'Adivina el Estadio',
      description: 'Reconoce los estadios más famosos del mundo',
      icon: MapPin,
      color: 'from-indigo-500 to-indigo-600',
      hoverColor: 'hover:from-indigo-600 hover:to-indigo-700',
      path: '/guess-stadium',
      badge: 'Lugares',
      difficulty: 'Medio',
      seoKeywords: 'estadios de fútbol, adivinar estadios, campos de fútbol'
    },
    {
      id: 'player-comparison',
      title: 'Comparador de Stats',
      description: 'Compara estadísticas entre jugadores famosos',
      icon: BarChart3,
      color: 'from-cyan-500 to-cyan-600',
      hoverColor: 'hover:from-cyan-600 hover:to-cyan-700',
      path: '/player-comparison',
      badge: 'Análisis',
      difficulty: 'Medio',
      seoKeywords: 'comparar jugadores de fútbol, estadísticas de fútbol, stats de jugadores'
    },
    {
      id: 'rapid-fire-trivia',
      title: 'Rapid Fire Trivia',
      description: 'Responde el máximo de preguntas en 60 segundos',
      icon: Zap,
      color: 'from-yellow-500 to-orange-600',
      hoverColor: 'hover:from-yellow-600 hover:to-orange-700',
      path: '/rapid-fire-trivia',
      badge: 'Velocidad',
      difficulty: 'Difícil',
      seoKeywords: 'trivia rápida de fútbol, preguntas rápidas de fútbol, retos de fútbol'
    },
    {
      id: 'guess-player-retro',
      title: 'Adivina la Leyenda',
      description: 'Reconoce a las leyendas del fútbol de épocas pasadas',
      icon: History,
      color: 'from-amber-500 to-orange-600',
      hoverColor: 'hover:from-amber-600 hover:to-orange-700',
      path: '/guess-player-retro',
      badge: 'Retro',
      difficulty: 'Difícil',
      seoKeywords: 'quiz de jugadores leyenda, reconocer futbolistas retirados, leyendas del fútbol'
    },
    {
      id: 'wordle-player',
      title: 'Wordle de Jugadores',
      description: 'Adivina el nombre del jugador letra por letra',
      icon: User,
      color: 'from-purple-500 to-indigo-600',
      hoverColor: 'hover:from-purple-600 hover:to-indigo-700',
      path: '/wordle-player',
      badge: 'Palabras',
      difficulty: 'Medio',
      seoKeywords: 'wordle de fútbol, football wordle español, wordle de jugadores, adivinar jugador tipo wordle'
    },
    {
      id: 'wordle-team',
      title: 'Wordle de Equipos',
      description: 'Adivina el nombre del equipo letra por letra',
      icon: Shield,
      color: 'from-orange-500 to-red-600',
      hoverColor: 'hover:from-orange-600 hover:to-red-700',
      path: '/wordle-team',
      badge: 'Palabras',
      difficulty: 'Medio',
      seoKeywords: 'wordle de equipos de fútbol, adivinar equipos tipo wordle, wordle de clubes'
    }
  ];

  const getGameResult = (gameId: string) => {
    return todayResults.find(r => r.game === gameId);
  };

  const getGameDisplayName = (gameId: string) => {
    const game = games.find(g => g.id === gameId);
    return game ? game.title : gameId;
  };

  return (
    <div className="space-y-6 sm:space-y-8 md:space-y-12">
      {/* SEO Content Hidden */}
      <div className="sr-only">
        <h1>Juegos de Fútbol Online Gratis - Quiz, Wordle y Trivia de Fútbol</h1>
        <p>Los mejores juegos de fútbol gratis: quiz de fútbol, wordle de jugadores, trivia de fútbol, adivinanzas de futbolistas, retos de fútbol, wordle de equipos de fútbol, adivinar jugador por foto, quiz de jugadores leyenda, reconocer futbolistas retirados.</p>
        <h2>Juegos de Fútbol Disponibles:</h2>
        <ul>
          <li>Quiz de Fútbol - Trivia de fútbol con preguntas de diferentes dificultades</li>
          <li>Wordle de Jugadores - Football wordle en español para adivinar jugadores</li>
          <li>Wordle de Equipos - Adivinar equipos de fútbol tipo wordle</li>
          <li>Adivina el Jugador - Juego de adivinar futbolistas por pistas</li>
          <li>Quiz de Jugadores Leyenda - Reconocer futbolistas retirados</li>
          <li>Escudos de Equipos - Adivinar equipos por sus logos</li>
          <li>Rapid Fire Trivia - Retos de fútbol de velocidad</li>
        </ul>
      </div>

      {/* Hero Section with enhanced design */}
      <div className="text-center space-y-3 sm:space-y-4 md:space-y-6 py-2 sm:py-4 md:py-8 px-2 sm:px-4">
        <div className="relative">
          <h1 className="text-2xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white leading-tight transition-colors duration-300">
            Bienvenido a
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-400 dark:to-emerald-400 block mt-1 sm:mt-2">
              FutbolMania
            </span>
          </h1>
          <div className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 md:-top-8 md:-right-8">
            <div className="w-3 h-3 sm:w-6 sm:h-6 md:w-12 md:h-12 bg-yellow-400 dark:bg-yellow-500 rounded-full animate-pulse opacity-80"></div>
          </div>
          <div className="absolute -bottom-0.5 -left-0.5 sm:-bottom-1 sm:-left-1 md:-bottom-4 md:-left-4">
            <div className="w-2 h-2 sm:w-4 sm:h-4 md:w-8 md:h-8 bg-green-400 dark:bg-green-500 rounded-full animate-bounce opacity-60"></div>
          </div>
        </div>
        
        <p className="text-sm sm:text-base md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto px-2 sm:px-4 leading-relaxed transition-colors duration-300">
          Los mejores <strong>juegos de fútbol online gratis</strong>: Quiz de fútbol, Wordle de jugadores, trivia de fútbol y adivinanzas de futbolistas. 
          <span className="font-semibold text-green-700 dark:text-green-400"> Un intento por día, múltiples dificultades y modos de tiempo.</span>
        </p>

        {/* SEO Keywords Integration */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 max-w-4xl mx-auto transition-colors duration-300">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-3 sm:mb-4">🏆 Juegos de Fútbol Gratis</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 text-xs sm:text-sm">
            <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg p-2 sm:p-3">
              <strong className="text-blue-600 dark:text-blue-400">Quiz & Trivia</strong>
              <p className="text-gray-600 dark:text-gray-300">Quiz de fútbol, trivia de fútbol, preguntas de fútbol</p>
            </div>
            <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg p-2 sm:p-3">
              <strong className="text-purple-600 dark:text-purple-400">Wordle de Fútbol</strong>
              <p className="text-gray-600 dark:text-gray-300">Wordle de jugadores, wordle de equipos, football wordle español</p>
            </div>
            <div className="bg-white/60 dark:bg-gray-800/60 rounded-lg p-2 sm:p-3">
              <strong className="text-orange-600 dark:text-orange-400">Adivinanzas</strong>
              <p className="text-gray-600 dark:text-gray-300">Adivinar jugadores, reconocer futbolistas, quiz de leyendas</p>
            </div>
          </div>
        </div>

        {/* Daily Challenge Notice */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border border-red-200 dark:border-red-800 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 max-w-2xl mx-auto transition-colors duration-300">
          <div className="flex items-center justify-center mb-2 sm:mb-3">
            <Clock className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-red-600 dark:text-red-400 mr-2" />
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-red-900 dark:text-red-300">Desafío Diario</h3>
          </div>
          <p className="text-red-800 dark:text-red-200 text-xs sm:text-sm leading-relaxed">
            <strong>¡Solo un intento por día por minijuego!</strong> Una respuesta incorrecta termina el juego inmediatamente. 
            Elige sabiamente tu dificultad y modo de tiempo. Los intentos se reinician a las 00:00.
          </p>
        </div>
      </div>

      {/* Games Grid with fixed height cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6 px-2 sm:px-4">
        {games.map((game, index) => {
          const Icon = game.icon;
          const hasPlayedToday = playedToday.includes(game.id);
          const gameResult = getGameResult(game.id);
          
          return (
            <Link
              key={game.id}
              to={game.path}
              className={`group block ${hasPlayedToday ? 'opacity-60 pointer-events-none' : ''}`}
              title={`${game.title} - ${game.seoKeywords}`}
              aria-label={`Jugar ${game.title}: ${game.description}`}
            >
              <article className={`relative bg-gradient-to-br ${game.color} ${!hasPlayedToday ? game.hoverColor : ''} rounded-xl sm:rounded-2xl md:rounded-3xl p-3 sm:p-4 md:p-6 text-white transform transition-all duration-500 ${!hasPlayedToday ? 'hover:scale-105 hover:shadow-2xl hover:-translate-y-2' : ''} overflow-hidden h-56 sm:h-64 md:h-72 flex flex-col`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 bg-white rounded-full -translate-y-8 translate-x-8 sm:-translate-y-12 sm:translate-x-12 md:-translate-y-16 md:translate-x-16"></div>
                  <div className="absolute bottom-0 left-0 w-12 h-12 sm:w-16 sm:h-16 md:w-24 md:h-24 bg-white rounded-full translate-y-6 -translate-x-6 sm:translate-y-8 sm:-translate-x-8 md:translate-y-12 md:-translate-x-12"></div>
                </div>

                {/* Badge */}
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 md:top-4 md:right-4 bg-white/20 backdrop-blur-sm rounded-full px-2 py-0.5 sm:px-2 sm:py-1 md:px-3 md:py-1 text-xs font-medium">
                  {hasPlayedToday ? (
                    gameResult?.won ? '🏆 Ganado' : '❌ Perdido'
                  ) : (
                    game.badge
                  )}
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-2 sm:mb-3 md:mb-4">
                    <div className="p-1.5 sm:p-2 md:p-3 bg-white/20 backdrop-blur-sm rounded-lg sm:rounded-xl md:rounded-2xl">
                      <Icon className="h-4 w-4 sm:h-6 sm:w-6 md:h-8 md:w-8" />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-lg md:text-xl font-bold mb-1 sm:mb-2 md:mb-3 leading-tight">{game.title}</h3>
                  <p className="text-white/90 text-xs sm:text-sm leading-relaxed mb-auto flex-1">{game.description}</p>

                  <div className="flex items-center justify-between mt-2 sm:mt-4">
                    <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
                      <div className="flex items-center text-xs">
                        <Target className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 mr-0.5 sm:mr-1" />
                        <span className="hidden sm:inline">{game.difficulty}</span>
                      </div>
                      <div className="flex items-center text-xs">
                        <Clock className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 mr-0.5 sm:mr-1" />
                        <span>1/día</span>
                      </div>
                      {gameResult && (
                        <div className="flex items-center text-xs">
                          <Trophy className="h-2.5 w-2.5 sm:h-3 sm:w-3 md:h-4 md:w-4 mr-0.5 sm:mr-1" />
                          <span>{gameResult.score} pts</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="inline-flex items-center text-xs font-medium bg-white/20 backdrop-blur-sm rounded-full px-2 py-1 sm:px-3 sm:py-1 md:px-4 md:py-2">
                      {hasPlayedToday ? (
                        gameResult?.won ? 'Ganado' : 'Perdido'
                      ) : (
                        'Jugar'
                      )}
                    </div>
                  </div>
                </div>

                {/* Hidden SEO content for each game */}
                <div className="sr-only">
                  <h4>{game.title}</h4>
                  <p>{game.seoKeywords}</p>
                </div>
              </article>
            </Link>
          );
        })}
      </div>

      {/* Enhanced Progress Summary */}
      {playedToday.length > 0 && (
        <section className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl md:rounded-3xl p-3 sm:p-4 md:p-6 border border-green-200 dark:border-gray-700 shadow-lg transition-colors duration-300 mx-2 sm:mx-4">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-center text-gray-900 dark:text-white mb-3 sm:mb-4 md:mb-6">Progreso de Hoy</h2>
          
          {/* Main Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 md:gap-6 mb-3 sm:mb-4 md:mb-6">
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-600 dark:text-blue-400">{todayStats.total}</div>
              <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Juegos jugados</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-green-600 dark:text-green-400">{todayStats.wins}</div>
              <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Ganados</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-red-600 dark:text-red-400">{todayStats.losses}</div>
              <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Perdidos</div>
            </div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-400 dark:text-gray-500">{games.length - todayStats.total}</div>
              <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">Restantes</div>
            </div>
          </div>

          {/* Win Rate */}
          {todayStats.total > 0 && (
            <div className="text-center mb-3 sm:mb-4 md:mb-6">
              <div className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Tasa de Éxito: {Math.round((todayStats.wins / todayStats.total) * 100)}%
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 md:h-3 max-w-md mx-auto">
                <div 
                  className="bg-gradient-to-r from-green-500 to-green-600 dark:from-green-400 dark:to-green-500 h-2 md:h-3 rounded-full transition-all duration-500"
                  style={{ width: `${(todayStats.wins / todayStats.total) * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Detailed Results */}
          {todayResults.length > 0 && (
            <div className="space-y-2 sm:space-y-3">
              <h3 className="text-sm sm:text-base md:text-lg font-semibold text-gray-900 dark:text-white text-center">Resultados Detallados</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
                {todayResults.map((result, index) => (
                  <div 
                    key={index}
                    className={`flex items-center justify-between p-2 md:p-3 rounded-lg ${
                      result.won 
                        ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
                        : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                    } transition-colors duration-300`}
                  >
                    <div className="flex items-center">
                      {result.won ? (
                        <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-green-600 dark:text-green-400 mr-2" />
                      ) : (
                        <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4 md:h-5 md:w-5 text-red-600 dark:text-red-400 mr-2" />
                      )}
                      <span className={`font-medium text-xs sm:text-sm md:text-base ${result.won ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>
                        {getGameDisplayName(result.game)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1 sm:space-x-2">
                      <span className={`text-xs md:text-sm ${result.won ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {result.score} pts
                      </span>
                      <span className={`text-xs px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-full ${
                        result.won 
                          ? 'bg-green-100 dark:bg-green-800 text-green-800 dark:text-green-200' 
                          : 'bg-red-100 dark:bg-red-800 text-red-800 dark:text-red-200'
                      }`}>
                        {result.won ? 'Ganado' : 'Perdido'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Completion Message */}
          {playedToday.length === games.length && (
            <div className="mt-3 sm:mt-4 md:mt-6 text-center">
              <p className="text-green-800 dark:text-green-300 font-medium text-xs sm:text-sm md:text-base">
                🎉 ¡Has completado todos los juegos de hoy! 
                {todayStats.wins === games.length ? ' ¡Perfecto! Ganaste todos los juegos.' : ''}
                {' '}Vuelve mañana para más desafíos.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Features Section */}
      <section className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 border border-green-200 dark:border-gray-700 shadow-lg transition-colors duration-300 mx-2 sm:mx-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-900 dark:text-white mb-4 sm:mb-6 md:mb-8">¿Por qué FutbolMania?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          <div className="text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-red-500 to-red-600 dark:from-red-600 dark:to-red-700 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Clock className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-white" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-2">Desafío Único Diario</h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm md:text-base">Solo un intento por día por minijuego. Cada respuesta cuenta, ¡no hay segundas oportunidades!</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Target className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-white" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-2">Múltiples Dificultades</h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm md:text-base">Desde principiante hasta experto, con diferentes modos de tiempo para cada nivel</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 bg-gradient-to-br from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4">
              <Trophy className="h-5 w-5 sm:h-6 sm:w-6 md:h-8 md:w-8 text-white" />
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 dark:text-white mb-2">Máxima Tensión</h3>
            <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm md:text-base">Una respuesta incorrecta termina el juego. La presión hace que cada decisión sea emocionante</p>
          </div>
        </div>
      </section>

      {/* SEO Footer Content */}
      <footer className="sr-only">
        <h2>Juegos de Fútbol Online Gratis en FutMania</h2>
        <p>FutMania es la mejor plataforma de juegos de fútbol online gratis. Disfruta de quiz de fútbol, wordle de jugadores, trivia de fútbol, adivinanzas de futbolistas y muchos más retos de fútbol.</p>
        <h3>Tipos de Juegos Disponibles:</h3>
        <ul>
          <li>Quiz de Fútbol: Trivia de fútbol con preguntas de diferentes dificultades</li>
          <li>Wordle de Fútbol: Football wordle en español para adivinar jugadores y equipos</li>
          <li>Adivinanzas de Fútbol: Juegos para adivinar jugadores, equipos y estadios</li>
          <li>Retos de Fútbol: Desafíos diarios con límite de tiempo</li>
          <li>Quiz de Leyendas: Reconocer futbolistas retirados y jugadores históricos</li>
        </ul>
      </footer>
    </div>
  );
};

export default HomePage;