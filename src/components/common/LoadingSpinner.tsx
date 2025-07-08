// Reusable loading spinner component
import React from 'react';
import { Loader } from 'lucide-react';

interface LoadingSpinnerProps {
  message: string;
  submessage?: string;
  color?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  message, 
  submessage = "Preparando el juego para ti",
  color = "text-blue-600 dark:text-blue-400"
}) => {
  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8 text-center transition-colors duration-300">
        <Loader className={`h-10 w-10 sm:h-12 sm:w-12 ${color} mx-auto mb-4 animate-spin`} />
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {message}
        </h2>
        <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">{submessage}</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;