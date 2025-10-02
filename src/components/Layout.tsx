import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Mail, FileText, Shield, Info } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import FloatingFootballs from './FloatingFootballs';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col transition-colors duration-200 relative">
      {/* Animated Football Background */}
      <FloatingFootballs />
      
      {/* Enhanced Header */}
      <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg border-b border-green-200/50 dark:border-gray-700/50 sticky top-0 z-50 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16 md:h-18">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="flex-shrink-0 flex items-center hover:opacity-80 transition-all duration-200 hover:scale-105 group">
                <div className="p-1.5 sm:p-2 bg-gradient-to-br from-green-500 to-emerald-600 dark:from-green-600 dark:to-emerald-700 rounded-lg sm:rounded-xl group-hover:shadow-lg transition-all duration-200">
                  <Trophy className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-white" />
                </div>
                <span className="ml-2 sm:ml-3 text-lg sm:text-xl md:text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                  FutMania
                </span>
              </Link>
            </div>

            {/* Theme Toggle */}
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto py-4 sm:py-6 md:py-8 px-3 sm:px-4 md:px-6 lg:px-8 relative z-10 w-full">
        {children}
      </main>

      {/* Enhanced Footer */}
      <footer className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-t border-green-200/50 dark:border-gray-700/50 mt-auto transition-colors duration-200 relative z-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            {/* Brand Section */}
            <div className="md:col-span-1">
              <div className="flex items-center mb-3">
                <div className="p-1 bg-gradient-to-br from-green-500 to-emerald-600 dark:from-green-600 dark:to-emerald-700 rounded-lg">
                  <Trophy className="h-4 w-4 text-white" />
                </div>
                <span className="ml-2 font-bold text-lg text-gray-900 dark:text-white">FutMania</span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                La plataforma definitiva de juegos de fútbol online. Gratis, divertido y educativo.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">Juegos Populares</h3>
              <ul className="space-y-2 text-sm">
                <li><Link to="/quiz" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">Quiz de Fútbol</Link></li>
                <li><Link to="/wordle-player" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">Wordle de Jugadores</Link></li>
                <li><Link to="/guess-player" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">Adivina el Jugador</Link></li>
                <li><Link to="/rapid-fire-trivia" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">Rapid Fire Trivia</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">Empresa</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/about" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors inline-flex items-center">
                    <Info className="h-3 w-3 mr-1" />
                    Sobre Nosotros
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors inline-flex items-center">
                    <Mail className="h-3 w-3 mr-1" />
                    Contacto
                  </Link>
                </li>
                <li>
                  <Link to="/admin/images" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors inline-flex items-center">
                    <FileText className="h-3 w-3 mr-1" />
                    Gestor de Imágenes
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/privacy" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors inline-flex items-center">
                    <Shield className="h-3 w-3 mr-1" />
                    Privacidad
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors inline-flex items-center">
                    <FileText className="h-3 w-3 mr-1" />
                    Términos
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Footer */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
              <p className="text-xs text-gray-500 dark:text-gray-500 text-center md:text-left">
                © 2025 FutMania. Todos los derechos reservados.
              </p>
              
              <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-500">
                <span>Hecho con ❤️ para los fanáticos del fútbol</span>
              </div>
            </div>
            
            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-500 max-w-4xl mx-auto leading-relaxed">
                Este sitio web es solo para fines educativos y de entretenimiento. Todas las imágenes, logos y marcas comerciales pertenecen a sus respectivos propietarios. 
                No tenemos afiliación oficial con FIFA, clubes de fútbol, ligas o federaciones mencionadas. 
                El uso de nombres, logos e imágenes se realiza bajo el principio de uso justo para propósitos informativos y educativos.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;