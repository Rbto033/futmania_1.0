import React from 'react';
import { Shield, Eye, Cookie, Mail, FileText } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Política de Privacidad
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Última actualización: {new Date().toLocaleDateString('es-ES')}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <section className="mb-8">
              <h2 className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <Eye className="h-6 w-6 mr-2 text-green-600" />
                Información que Recopilamos
              </h2>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">Datos de Juego</h3>
                <ul className="text-green-800 dark:text-green-200 space-y-1">
                  <li>• Puntuaciones y estadísticas de juego (almacenadas localmente)</li>
                  <li>• Preferencias de dificultad y modo de juego</li>
                  <li>• Progreso diario en los minijuegos</li>
                  <li>• Configuración de tema (claro/oscuro)</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Datos Técnicos</h3>
                <ul className="text-blue-800 dark:text-blue-200 space-y-1">
                  <li>• Dirección IP (para análisis de tráfico)</li>
                  <li>• Tipo de navegador y dispositivo</li>
                  <li>• Páginas visitadas y tiempo de permanencia</li>
                  <li>• Referencia de origen (cómo llegaste a nuestro sitio)</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <Cookie className="h-6 w-6 mr-2 text-orange-600" />
                Uso de Cookies y Tecnologías Similares
              </h2>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Cookies Esenciales</h3>
                <p className="text-orange-800 dark:text-orange-200">
                  Utilizamos cookies para guardar tus preferencias de juego, tema y progreso diario. 
                  Estas cookies son necesarias para el funcionamiento básico del sitio.
                </p>
              </div>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Google AdSense</h3>
                <p className="text-purple-800 dark:text-purple-200">
                  Utilizamos Google AdSense para mostrar anuncios. Google puede usar cookies para 
                  personalizar los anuncios según tus intereses. Puedes gestionar estas preferencias 
                  en tu cuenta de Google.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 dark:text-gray-300 mb-2">Google Analytics</h3>
                <p className="text-gray-800 dark:text-gray-200">
                  Usamos Google Analytics para entender cómo los usuarios interactúan con nuestro sitio. 
                  Esta información nos ayuda a mejorar la experiencia de usuario.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <FileText className="h-6 w-6 mr-2 text-indigo-600" />
                Cómo Utilizamos tu Información
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4">
                  <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">Mejora del Servicio</h3>
                  <ul className="text-indigo-800 dark:text-indigo-200 space-y-1 text-sm">
                    <li>• Personalizar tu experiencia de juego</li>
                    <li>• Analizar patrones de uso</li>
                    <li>• Optimizar el rendimiento del sitio</li>
                    <li>• Desarrollar nuevas funcionalidades</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                  <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">Comunicación</h3>
                  <ul className="text-green-800 dark:text-green-200 space-y-1 text-sm">
                    <li>• Responder a consultas de soporte</li>
                    <li>• Enviar actualizaciones importantes</li>
                    <li>• Notificar cambios en políticas</li>
                    <li>• Proporcionar asistencia técnica</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Compartir Información con Terceros
              </h2>
              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">No Vendemos tus Datos</h3>
                <p className="text-red-800 dark:text-red-200">
                  Nunca vendemos, alquilamos o compartimos tu información personal con terceros 
                  para fines comerciales sin tu consentimiento explícito.
                </p>
              </div>
              
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">Servicios de Terceros</h3>
                <p className="text-yellow-800 dark:text-yellow-200">
                  Utilizamos servicios de terceros como Google AdSense y Google Analytics. 
                  Estos servicios tienen sus propias políticas de privacidad que recomendamos revisar.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Tus Derechos
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Acceso y Control</h3>
                  <ul className="text-blue-800 dark:text-blue-200 space-y-1 text-sm">
                    <li>• Acceder a tus datos personales</li>
                    <li>• Corregir información incorrecta</li>
                    <li>• Eliminar tus datos</li>
                    <li>• Portabilidad de datos</li>
                  </ul>
                </div>
                
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Gestión de Cookies</h3>
                  <ul className="text-purple-800 dark:text-purple-200 space-y-1 text-sm">
                    <li>• Configurar preferencias de cookies</li>
                    <li>• Desactivar cookies no esenciales</li>
                    <li>• Gestionar anuncios personalizados</li>
                    <li>• Opt-out de análisis</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Seguridad de los Datos
              </h2>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <p className="text-green-800 dark:text-green-200">
                  Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger 
                  tu información personal contra acceso no autorizado, alteración, divulgación o destrucción. 
                  Esto incluye encriptación HTTPS, almacenamiento seguro y acceso limitado a los datos.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <Mail className="h-6 w-6 mr-2 text-green-600" />
                Contacto
              </h2>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-gray-800 dark:text-gray-200 mb-2">
                  Si tienes preguntas sobre esta Política de Privacidad o sobre cómo manejamos tus datos, 
                  puedes contactarnos:
                </p>
                <ul className="text-gray-700 dark:text-gray-300 space-y-1">
                  <li>• <strong>Email:</strong> futmania.game@gmail.com</li>
                  <li>• <strong>Sitio web:</strong> https://fut-mania.netlify.app</li>
                  <li>• <strong>Respuesta:</strong> Dentro de 48 horas</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Cambios en esta Política
              </h2>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <p className="text-blue-800 dark:text-blue-200">
                  Podemos actualizar esta Política de Privacidad ocasionalmente. Te notificaremos sobre 
                  cambios significativos publicando la nueva política en esta página y actualizando la 
                  fecha de "última actualización". Te recomendamos revisar esta política periódicamente.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;