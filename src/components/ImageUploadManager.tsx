import React, { useState } from 'react';
import { Upload, CheckCircle, XCircle, RefreshCw, Image, Folder } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface UploadResult {
  fileName: string;
  success: boolean;
  message: string;
  url?: string;
}

const ImageUploadManager: React.FC = () => {
  const [uploading, setUploading] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [results, setResults] = useState<UploadResult[]>([]);
  const [selectedFolder, setSelectedFolder] = useState('equipos');

  const folders = [
    { id: 'equipos', name: 'Logos de Equipos', path: 'logos-equipos' },
    { id: 'selecciones', name: 'Logos de Selecciones', path: 'logos-selecciones' },
    { id: 'jugadores', name: 'Avatares de Jugadores', path: 'avatares-jugadores' },
    { id: 'jugadores-retro', name: 'Avatares de Leyendas', path: 'avatares-jugadores-retro' },
    { id: 'estadios', name: 'Imágenes de Estadios', path: 'imagenes-estadios' }
  ];

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setResults([]);

    const uploadResults: UploadResult[] = [];
    const selectedFolderPath = folders.find(f => f.id === selectedFolder)?.path || 'equipos';

    for (const file of Array.from(files)) {
      try {
        // Validate file type
        if (!file.type.startsWith('image/')) {
          uploadResults.push({
            fileName: file.name,
            success: false,
            message: 'No es un archivo de imagen válido'
          });
          continue;
        }

        // Generate file path
        const fileExt = file.name.split('.').pop();
        const fileName = file.name.replace(`.${fileExt}`, '').toLowerCase().replace(/\s+/g, '_');
        const filePath = `${selectedFolderPath}/${fileName}.${fileExt}`;

        // Upload file to Supabase Storage
        const { data, error } = await supabase.storage
          .from('game-assets')
          .upload(filePath, file, {
            cacheControl: '3600',
            upsert: true
          });

        if (error) {
          uploadResults.push({
            fileName: file.name,
            success: false,
            message: error.message
          });
        } else {
          // Get public URL
          const { data: { publicUrl } } = supabase.storage
            .from('game-assets')
            .getPublicUrl(filePath);

          uploadResults.push({
            fileName: file.name,
            success: true,
            message: 'Subido exitosamente',
            url: publicUrl
          });
        }
      } catch (error) {
        uploadResults.push({
          fileName: file.name,
          success: false,
          message: error instanceof Error ? error.message : 'Error desconocido'
        });
      }
    }

    setResults(uploadResults);
    setUploading(false);

    // Clear the input
    event.target.value = '';
  };

  const processExistingImages = async () => {
    setProcessing(true);
    
    try {
      // Call the Edge Function to process existing images
      const { data, error } = await supabase.functions.invoke('update-image-url/process-existing');
      
      if (error) {
        console.error('Error processing existing images:', error);
        alert('Error al procesar imágenes existentes: ' + error.message);
      } else {
        console.log('Processing result:', data);
        alert(`Procesamiento completado: ${data.successful} exitosos de ${data.processed} archivos`);
      }
    } catch (error) {
      console.error('Error calling function:', error);
      alert('Error al llamar la función de procesamiento');
    }
    
    setProcessing(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Gestor de Imágenes
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Sube imágenes y se actualizarán automáticamente las URLs en la base de datos
        </p>
      </div>

      {/* Folder Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Selecciona el tipo de imagen:
        </label>
        <select
          value={selectedFolder}
          onChange={(e) => setSelectedFolder(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          {folders.map((folder) => (
            <option key={folder.id} value={folder.id}>
              {folder.name}
            </option>
          ))}
        </select>
      </div>

      {/* File Upload */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Subir imágenes:
        </label>
        <div className="flex items-center justify-center w-full">
          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 dark:hover:bg-gray-800 dark:bg-gray-700 hover:bg-gray-100 dark:border-gray-600 dark:hover:border-gray-500">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-8 h-8 mb-4 text-gray-500 dark:text-gray-400" />
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Haz clic para subir</span> o arrastra y suelta
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">PNG, JPG, GIF, WEBP (MAX. 50MB)</p>
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Process Existing Images Button */}
      <div className="mb-6">
        <button
          onClick={processExistingImages}
          disabled={processing}
          className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${processing ? 'animate-spin' : ''}`} />
          {processing ? 'Procesando...' : 'Procesar Imágenes Existentes'}
        </button>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Actualiza las URLs de todas las imágenes ya subidas en Storage
        </p>
      </div>

      {/* Upload Status */}
      {uploading && (
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-center">
            <RefreshCw className="h-5 w-5 text-blue-600 dark:text-blue-400 animate-spin mr-2" />
            <span className="text-blue-800 dark:text-blue-300">Subiendo archivos...</span>
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Resultados:</h3>
          {results.map((result, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-lg ${
                result.success
                  ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                  : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
              }`}
            >
              <div className="flex items-center">
                {result.success ? (
                  <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
                )}
                <div>
                  <p className={`font-medium ${
                    result.success ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'
                  }`}>
                    {result.fileName}
                  </p>
                  <p className={`text-sm ${
                    result.success ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {result.message}
                  </p>
                </div>
              </div>
              {result.url && (
                <a
                  href={result.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300"
                >
                  <Image className="h-5 w-5" />
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Instrucciones de Nomenclatura:
        </h3>
        <ul className="text-sm text-gray-600 dark:text-gray-300 space-y-1">
          <li>• <strong>Equipos:</strong> real_madrid.png, barcelona.jpg</li>
          <li>• <strong>Jugadores:</strong> lionel_messi.jpg, cristiano_ronaldo.png</li>
          <li>• <strong>Estadios:</strong> camp_nou.jpg, santiago_bernabeu.png</li>
          <li>• Los nombres de archivo deben coincidir con los nombres en la base de datos</li>
          <li>• Se pueden usar espacios, guiones o guiones bajos en los nombres</li>
          <li>• Las URLs se actualizarán automáticamente al subir las imágenes</li>
        </ul>
      </div>
    </div>
  );
};

export default ImageUploadManager;