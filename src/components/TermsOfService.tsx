import React from 'react';
import { FileText, Scale, AlertTriangle, Users, Shield } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 transition-colors duration-300">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4">
              <Scale className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Términos de Servicio
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Última actualización: {new Date().toLocaleDateString('es-ES')}
            </p>
          </div>

          {/* Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <section className="mb-8">
              <h2 className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <FileText className="h-6 w-6 mr-2 text-blue-600" />
                Aceptación de los Términos
              </h2>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <p className="text-blue-800 dark:text-blue-200">
                  Al acceder y utilizar FutMania (el "Servicio"), aceptas estar sujeto a estos Términos de Servicio. 
                  Si no estás de acuerdo con alguna parte de estos términos, no debes usar nuestro servicio.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Descripción del Servicio
              </h2>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">¿Qué es FutMania?</h3>
                <p className="text-green-800 dark:text-green-200">
                  FutMania es una plataforma de juegos de fútbol online gratuita que ofrece diversos minijuegos 
                  educativos y de entretenimiento relacionados con el fútbol, incluyendo quiz, wordle, 
                  adivinanzas y trivia.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                  <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Juegos Disponibles</h3>
                  <ul className="text-purple-800 dark:text-purple-200 space-y-1 text-sm">
                    <li>• Quiz de Fútbol</li>
                    <li>• Wordle de Jugadores</li>
                    <li>• Wordle de Equipos</li>
                    <li>• Adivina el Jugador</li>
                    <li>• Adivina el Equipo</li>
                    <li>• Y más...</li>
                  </ul>
                </div>
                
                <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Características</h3>
                  <ul className="text-orange-800 dark:text-orange-200 space-y-1 text-sm">
                    <li>• Completamente gratuito</li>
                    <li>• Sin registro requerido</li>
                    <li>• Múltiples dificultades</li>
                    <li>• Desafíos diarios</li>
                    <li>• Interfaz responsive</li>
                    <li>• Modo oscuro/claro</li>
                  </ul>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <Users className="h-6 w-6 mr-2 text-green-600" />
                Uso Aceptable
              </h2>
              
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-green-900 dark:text-green-300 mb-2">Usos Permitidos</h3>
                <ul className="text-green-800 dark:text-green-200 space-y-1">
                  <li>• Jugar los minijuegos para entretenimiento personal</li>
                  <li>• Compartir el sitio con amigos y familiares</li>
                  <li>• Usar el contenido para fines educativos no comerciales</li>
                  <li>• Proporcionar feedback constructivo</li>
                </ul>
              </div>

              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">Usos Prohibidos</h3>
                <ul className="text-red-800 dark:text-red-200 space-y-1">
                  <li>• Usar bots o scripts automatizados</li>
                  <li>• Intentar hackear o comprometer la seguridad</li>
                  <li>• Copiar o redistribuir el contenido sin permiso</li>
                  <li>• Usar el servicio para actividades ilegales</li>
                  <li>• Sobrecargar intencionalmente los servidores</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Propiedad Intelectual
              </h2>
              
              <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">Nuestro Contenido</h3>
                <p className="text-yellow-800 dark:text-yellow-200">
                  Todo el contenido original de FutMania, incluyendo diseño, código, preguntas de quiz, 
                  y funcionalidades, está protegido por derechos de autor y otras leyes de propiedad intelectual.
                </p>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Contenido de Terceros</h3>
                <p className="text-blue-800 dark:text-blue-200">
                  Las imágenes, logos y marcas comerciales de equipos, jugadores y organizaciones de fútbol 
                  pertenecen a sus respectivos propietarios. Su uso se realiza bajo el principio de uso justo 
                  para fines educativos y de entretenimiento.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <AlertTriangle className="h-6 w-6 mr-2 text-orange-600" />
                Limitación de Responsabilidad
              </h2>
              
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Disponibilidad del Servicio</h3>
                <p className="text-orange-800 dark:text-orange-200">
                  Nos esforzamos por mantener el servicio disponible 24/7, pero no garantizamos un tiempo de 
                  actividad del 100%. Podemos experimentar interrupciones por mantenimiento, actualizaciones 
                  o problemas técnicos.
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 dark:text-gray-300 mb-2">Exactitud del Contenido</h3>
                <p className="text-gray-800 dark:text-gray-200">
                  Aunque nos esforzamos por mantener la información actualizada y precisa, no garantizamos 
                  la exactitud completa de todos los datos de fútbol. Los usuarios deben verificar 
                  información crítica de fuentes oficiales.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Publicidad y Monetización
              </h2>
              
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 mb-4">
                <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">Google AdSense</h3>
                <p className="text-purple-800 dark:text-purple-200">
                  Utilizamos Google AdSense para mostrar anuncios que nos ayudan a mantener el servicio gratuito. 
                  Los anuncios pueden ser personalizados según tus intereses y comportamiento de navegación.
                </p>
              </div>

              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4">
                <h3 className="font-semibold text-indigo-900 dark:text-indigo-300 mb-2">Política de Anuncios</h3>
                <ul className="text-indigo-800 dark:text-indigo-200 space-y-1">
                  <li>• Los anuncios están claramente identificados</li>
                  <li>• No promocionamos contenido inapropiado</li>
                  <li>• Puedes gestionar preferencias de anuncios en tu cuenta de Google</li>
                  <li>• No somos responsables del contenido de anuncios de terceros</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="flex items-center text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                <Shield className="h-6 w-6 mr-2 text-green-600" />
                Privacidad y Datos
              </h2>
              
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <p className="text-green-800 dark:text-green-200">
                  Tu privacidad es importante para nosotros. El uso de nuestro servicio también está sujeto 
                  a nuestra Política de Privacidad, que explica cómo recopilamos, usamos y protegemos tu información. 
                  Te recomendamos leer nuestra Política de Privacidad para entender nuestras prácticas.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Modificaciones de los Términos
              </h2>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <p className="text-blue-800 dark:text-blue-200">
                  Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios 
                  significativos serán notificados mediante un aviso en el sitio web. El uso continuado 
                  del servicio después de los cambios constituye tu aceptación de los nuevos términos.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Terminación del Servicio
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                  <h3 className="font-semibold text-red-900 dark:text-red-300 mb-2">Por Nuestra Parte</h3>
                  <p className="text-red-800 dark:text-red-200 text-sm">
                    Podemos suspender o terminar tu acceso al servicio si violas estos términos 
                    o por razones operativas legítimas.
                  </p>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-gray-300 mb-2">Por Tu Parte</h3>
                  <p className="text-gray-800 dark:text-gray-200 text-sm">
                    Puedes dejar de usar el servicio en cualquier momento. Los datos almacenados 
                    localmente permanecerán en tu dispositivo.
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Ley Aplicable
              </h2>
              
              <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-lg p-4">
                <p className="text-indigo-800 dark:text-indigo-200">
                  Estos términos se rigen por las leyes de España. Cualquier disputa relacionada con 
                  estos términos será resuelta en los tribunales competentes de España.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                Contacto
              </h2>
              
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <p className="text-gray-800 dark:text-gray-200 mb-2">
                  Si tienes preguntas sobre estos Términos de Servicio, puedes contactarnos:
                </p>
                <ul className="text-gray-700 dark:text-gray-300 space-y-1">
                  <li>• <strong>Email:</strong> futmania.game@gmail.com</li>
                  <li>• <strong>Sitio web:</strong> https://fut-mania.netlify.app</li>
                  <li>• <strong>Respuesta:</strong> Dentro de 48 horas</li>
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;