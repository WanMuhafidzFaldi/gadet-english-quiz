import React from 'react';
import { TTSProvider } from '../types';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProvider: TTSProvider;
  onSelectProvider: (provider: TTSProvider) => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose, selectedProvider, onSelectProvider }) => {
  if (!isOpen) {
    return null;
  }
  
  const handleSelect = (provider: TTSProvider) => {
    onSelectProvider(provider);
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
      <div
        className="relative w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 id="settings-title" className="text-xl font-bold text-gray-900 dark:text-white">
            Audio Settings
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Close settings"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Choose the Text-to-Speech (TTS) provider for listening comprehension quizzes.
        </p>
        
        <div className="space-y-3">
          <button
            onClick={() => handleSelect(TTSProvider.OpenAI)}
            className={`w-full p-4 text-left font-semibold rounded-lg border-2 transition-all flex items-center justify-between ${selectedProvider === TTSProvider.OpenAI ? 'bg-blue-100 dark:bg-blue-900/50 border-blue-500 text-blue-800 dark:text-blue-200 ring-2 ring-blue-500/50' : 'bg-white dark:bg-gray-800/50 border-gray-300 dark:border-gray-600 hover:border-blue-400'}`}
          >
            <span>OpenAI TTS</span>
            <span className="text-sm font-normal text-green-600 dark:text-green-400">Recommended</span>
          </button>
          
           <button
            onClick={() => handleSelect(TTSProvider.EdgeTTS)}
            className={`w-full p-4 text-left font-semibold rounded-lg border-2 transition-all flex items-center justify-between ${selectedProvider === TTSProvider.EdgeTTS ? 'bg-blue-100 dark:bg-blue-900/50 border-blue-500 text-blue-800 dark:text-blue-200 ring-2 ring-blue-500/50' : 'bg-white dark:bg-gray-800/50 border-gray-300 dark:border-gray-600 hover:border-blue-400'}`}
          >
            <span>Edge TTS (Local)</span>
             <span className="text-sm font-normal text-orange-600 dark:text-orange-400">Custom URL</span>
          </button>

          <div className="pt-2">
            <button
                disabled
                className="w-full p-4 text-left font-semibold rounded-lg border-2 transition-all flex items-center justify-between bg-gray-100 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 cursor-not-allowed"
            >
                <span className="text-gray-400 dark:text-gray-500">Gemini TTS</span>
                <span className="text-sm font-normal text-gray-400 dark:text-gray-500">Not Available</span>
            </button>
             <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 px-1">
                Note: The standard Gemini API does not yet support Text-to-Speech.
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
