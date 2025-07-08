import React from 'react';
import { Trophy, Target, Users, Zap, Heart, Star, Award, Globe } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl mb-6 shadow-lg">
            <Trophy className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
            Sobre <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">FutMania</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            La plataforma definitiva de juegos de fútbol online, donde la pasión por el fútbol se encuentra con el entretenimiento digital.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-8 md:p-12 mb-12 transition-colors duration-300">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Nuestra Misión
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Crear la experiencia de juegos de fútbol más divertida y educativa del mundo, 
                donde los fanáticos pueden poner a prueba sus conocimientos, aprender datos 
                fascinantes y disfrutar de desafíos únicos.
              </p>
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-2 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-300 rounded-full text-sm font-medium">
                  Educativo
                </span>
                <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 rounded-full text-sm font-medium">
                  Entretenido
                </span>
                <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-300 rounded-full text-sm font-medium">
                  Accesible
                </span>
                <span className="px-4 py-2 bg-orange-100 dark:bg-orange-900/20 text-orange-800 dark:text-orange-300 rounded-full text-sm font-medium">
                  Gratuito
                </span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white text-center">
                <Target className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">10+</div>
                <div className="text-sm opacity-90">Juegos Únicos</div>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-6 text-white text-center">
                <Users className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">1000+</div>
                <div className="text-sm opacity-90">Preguntas</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl p-6 text-white text-center">
                <Zap className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm opacity-90">Disponible</div>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-6 text-white text-center">
                <Globe className="h-8 w-8 mx-auto mb-2" />
                <div className="text-2xl font-bold">100%</div>
                <div className="text-sm opacity-90">Gratis</div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-4">
              <Trophy className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Desafíos Únicos
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Desde quiz tradicionales hasta innovadores juegos tipo Wordle, 
              ofrecemos experiencias únicas que no encontrarás en ningún otro lugar.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4">
              <Target className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Múltiples Dificultades
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Desde principiantes hasta expertos, nuestros juegos se adaptan a 
              todos los niveles de conocimiento futbolístico.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Hecho con Pasión
            </h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Creado por fanáticos del fútbol para fanáticos del fútbol, 
              cada detalle está pensado para brindar la mejor experiencia.
            </p>
          </div>
        </div>

        {/* Games Showcase */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-8 md:p-12 mb-12 transition-colors duration-300">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Nuestros Juegos
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                name: 'Quiz de Fútbol',
                description: 'Pon a prueba tus conocimientos con preguntas de todos los niveles',
                icon: '🧠',
                color: 'from-blue-500 to-blue-600'
              },
              {
                name: 'Wordle de Jugadores',
                description: 'Adivina el nombre del jugador letra por letra',
                icon: '⚽',
                color: 'from-purple-500 to-purple-600'
              },
              {
                name: 'Adivina el Equipo',
                description: 'Reconoce los escudos de los equipos más famosos',
                icon: '🛡️',
                color: 'from-orange-500 to-orange-600'
              },
              {
                name: 'Rapid Fire Trivia',
                description: 'Responde el máximo de preguntas en 60 segundos',
                icon: '⚡',
                color: 'from-yellow-500 to-orange-600'
              },
              {
                name: 'Leyendas del Fútbol',
                description: 'Reconoce a los grandes jugadores de la historia',
                icon: '👑',
                color: 'from-amber-500 to-orange-600'
              },
              {
                name: 'Estadios Famosos',
                description: 'Identifica los estadios más icónicos del mundo',
                icon: '🏟️',
                color: 'from-indigo-500 to-indigo-600'
              }
            ].map((game, index) => (
              <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6 transition-colors duration-300">
                <div className={`w-12 h-12 bg-gradient-to-br ${game.color} rounded-xl flex items-center justify-center mb-4 text-xl`}>
                  {game.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {game.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {game.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Values Section */}
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 dark:from-green-600 dark:to-emerald-700 rounded-3xl shadow-lg p-8 md:p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            Nuestros Valores
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Excelencia</h3>
              <p className="text-green-100 text-sm">
                Nos esforzamos por ofrecer la mejor experiencia de juego posible
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Comunidad</h3>
              <p className="text-green-100 text-sm">
                Construimos una comunidad de fanáticos del fútbol unidos por la pasión
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovación</h3>
              <p className="text-green-100 text-sm">
                Creamos experiencias de juego únicas e innovadoras
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Pasión</h3>
              <p className="text-green-100 text-sm">
                El amor por el fútbol impulsa todo lo que hacemos
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            ¿Listo para el Desafío?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Únete a miles de fanáticos del fútbol que ya están disfrutando de nuestros juegos. 
            ¡Es gratis y no necesitas registrarte!
          </p>
          <a
            href="/"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold text-lg rounded-2xl hover:from-green-700 hover:to-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <Trophy className="h-6 w-6 mr-2" />
            Comenzar a Jugar
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;