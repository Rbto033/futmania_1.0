// Reusable error message component
import React from 'react';
import { XCircle, RotateCcw } from 'lucide-react';

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry: () => void;
  retryText?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title = "Error",
  message,
  onRetry,
  retryText = "Volver al Inicio"
}) => {
  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 text-center transition-colors duration-300">
        <XCircle className="h-10 w-10 sm:h-12 sm:w-12 text-red-600 dark:text-red-400 mx-auto mb-4" />
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {title}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6 text-sm sm:text-base">{message}</p>
        <button
          onClick={onRetry}
          className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-red-600 dark:bg-red-500 text-white font-semibold rounded-lg hover:bg-red-700 dark:hover:bg-red-600 transition-colors duration-200 text-sm sm:text-base"
        >
          <RotateCcw className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
          {retryText}
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;