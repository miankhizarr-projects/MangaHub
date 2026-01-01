import React from 'react';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';

interface ErrorModalProps {
  message: string;
  onClose: () => void;
}

const ErrorModal: React.FC<ErrorModalProps> = ({ message, onClose }) => {
  if (!message) return null;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 z-[100] flex justify-center items-center p-4"
      aria-modal="true"
      role="dialog"
      onClick={onClose}
    >
      <div 
        className="bg-secondary p-6 rounded-lg shadow-xl max-w-md w-full text-center animate-fade-in"
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside the modal
      >
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30 mb-4">
            <ExclamationTriangleIcon className="h-6 w-6 text-highlight" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-bold text-text-main mb-3">An Error Occurred</h2>
        <p className="text-text-muted mb-6">{message}</p>
        <button 
          onClick={onClose}
          className="w-full bg-highlight text-white font-bold py-2 px-6 rounded-lg hover:bg-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-secondary focus:ring-highlight"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ErrorModal;
