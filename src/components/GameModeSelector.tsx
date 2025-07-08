import React from 'react';
import { Clock, Zap, Target, Infinity, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatTimeUntilReset } from '../utils/gameHelpers';
import type { ModoTiempo, Dificultad } from '../services/database';
import { DIFFICULTY_COLORS, TIME_MODE_COLORS } from '../utils/constants';

interface GameModeSelectorProps {
  onStart: (dificultad: Dificultad, modoTiempo: ModoTiempo) => void;
  canPlay: boolean;
  timeUntilReset?: number;
}

const GameModeSelector: React.FC<GameModeSelectorProps> = ({ onStart, canPlay, timeUntilReset }) => {
  const navigate = useNavigate();
  const [selectedDifficulty, setSelectedDifficulty] = React.useState<Dificultad>('medio');
  const [selectedTimeMode, setSelectedTimeMode] = React.useState<ModoTiempo>('60s');

  // Scroll to top when component mounts
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const difficulties = [
    { id: 'facil' as Dificultad, name: 'Fácil', color: DIFFICULTY_COLORS.facil, icon: '🟢' },
    { id: 'medio' as Dificultad, name: 'Medio', color: DIFFICULTY_COLORS.medio, icon: '🟡' },
    { id: 'dificil' as Dificultad, name: 'Difícil', color: DIFFICULTY_COLORS.dificil, icon: '🔴' }
  ];

  const timeModes = [
    { id: '40s' as ModoTiempo, name: '40 segundos', icon: Zap, color: TIME_MODE_COLORS['40s'] },
    { id: '60s' as ModoTiempo, name: '60 segundos', icon: Clock, color: TIME_MODE_COLORS['60s'] },
    { id: '90s' as ModoTiempo, name: '90 segundos', icon: Target, color: TIME_MODE_COLORS['90s'] },
    { id: 'sin_limite' as ModoTiempo, name: 'Sin límite', icon: Infinity, color: TIME_MODE_COLORS.sin_limite }
  ];

  if (!canPlay && timeUntilReset) {
    return (
      <div className="max-w-2xl mx-auto px-3 sm:px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 text-center transition-colors duration-300">
          <div className="text-4xl sm:text-5xl md:text-6xl mb-4">⏰</div>
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-4">¡Ya jugaste hoy!</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm sm:text-base">
            Solo puedes jugar una vez por día cada minijuego. Podrás volver a jugar en{' '}
            <span className="font-bold text-blue-600 dark:text-blue-400">
              {formatTimeUntilReset(timeUntilReset)}
            </span>
          </p>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 sm:p-4 mb-6 transition-colors duration-300">
            <p className="text-blue-800 dark:text-blue-300 text-xs sm:text-sm">
              💡 <strong>Recuerda:</strong> Cada minijuego se puede jugar solo una vez por día.
              ¡Vuelve mañana para más desafíos!
            </p>
          </div>
          
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-200 shadow-lg text-sm sm:text-base"
          >
            <Home className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 sm:p-6 transition-colors duration-300">
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">Selecciona tu Desafío</h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm">Elige la dificultad y el modo de tiempo</p>
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-2 mt-3 transition-colors duration-300">
            <p className="text-red-800 dark:text-red-300 text-xs font-medium">
              ⚠️ <strong>Importante:</strong> Solo tienes un intento por día. Si te equivocas en cualquier respuesta, el juego termina.
            </p>
          </div>
        </div>

        <div className="mb-4 sm:mb-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3">Dificultad</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {difficulties.map((difficulty) => (
              <button
                key={difficulty.id}
                onClick={() => setSelectedDifficulty(difficulty.id)}
                className={`p-2 sm:p-3 rounded-lg border-2 transition-all duration-200 text-sm ${
                  selectedDifficulty === difficulty.id
                    ? `border-gray-400 bg-gradient-to-r ${difficulty.color} text-white`
                    : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white'
                }`}
              >
                <div className="text-lg mb-1">{difficulty.icon}</div>
                <div className="font-semibold">{difficulty.name}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 sm:mb-6">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white mb-3">Modo de Tiempo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {timeModes.map((mode) => {
              const Icon = mode.icon;
              return (
                <button
                  key={mode.id}
                  onClick={() => setSelectedTimeMode(mode.id)}
                  className={`p-2 sm:p-3 rounded-lg border-2 transition-all duration-200 text-sm ${
                    selectedTimeMode === mode.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 bg-white dark:bg-gray-700'
                  }`}
                >
                  <Icon className={`h-4 w-4 sm:h-5 sm:w-5 mx-auto mb-1 ${mode.color}`} />
                  <div className="font-semibold text-gray-900 dark:text-white">{mode.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 transition-colors duration-300">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2 text-sm">Reglas del Juego</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-gray-600 dark:text-gray-300">
            <div>
              <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-1">Sistema de Puntos:</h4>
              <ul className="space-y-1">
                <li>• Sin pistas: 5 puntos</li>
                <li>• Con 1 pista: 4 puntos</li>
                <li>• Con 2 pistas: 3 puntos</li>
                <li>• Con 3+ pistas: 1 punto</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-800 dark:text-gray-200 mb-1">Límites:</h4>
              <ul className="space-y-1">
                <li>• <strong>1 intento por día por minijuego</strong></li>
                <li>• Reinicio a las 00:00</li>
                <li>• Una respuesta incorrecta = fin del juego</li>
                <li>• No se guardan puntuaciones</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={() => onStart(selectedDifficulty, selectedTimeMode)}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm sm:text-base rounded-lg hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            <Target className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            ¡Comenzar Desafío!
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameModeSelector;