import React from 'react';

interface HeaderProps {
    onHomeClick: () => void;
    showHomeButton: boolean;
    onSettingsClick: () => void;
    showSettingsButton: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onHomeClick, showHomeButton, onSettingsClick, showSettingsButton }) => {
  return (
    <header className="w-full max-w-2xl mx-auto py-6 px-2 flex justify-between items-center">
        <div className="flex items-center space-x-3">
            {showSettingsButton && (
                 <button
                    onClick={onSettingsClick}
                    className="flex items-center justify-center w-10 h-10 text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800/50 border border-gray-300 dark:border-gray-700 rounded-full shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900"
                    aria-label="Open audio settings"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v3a2 2 0 01-2 2H4a2 2 0 01-2-2v-3z" />
                    </svg>
                </button>
            )}
            <div className="flex items-center space-x-3">
              <img src="https://www.gstatic.com/images/branding/product/1x/gemini_48dp.png" alt="logo" className="w-8 h-8"/>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white tracking-tight">
                  GadetQuiz <span className="text-blue-600 dark:text-blue-400">AI</span>
              </h1>
            </div>
        </div>
        {showHomeButton && (
             <button
                onClick={onHomeClick}
                className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800/50 border border-gray-300 dark:border-gray-700 rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span>Menu</span>
            </button>
        )}
    </header>
  );
};
