
import React from 'react';

interface OptionButtonProps {
  optionText: string;
  isSelected: boolean;
  isCorrect: boolean;
  showResult: boolean;
  disabled: boolean;
  onClick: () => void;
}

export const OptionButton: React.FC<OptionButtonProps> = ({
  optionText,
  isSelected,
  isCorrect,
  showResult,
  disabled,
  onClick,
}) => {
  const getButtonClasses = () => {
    const baseClasses = "w-full p-4 text-left font-medium rounded-lg border-2 transition-all duration-200 flex items-center justify-between";
    const disabledClasses = "disabled:cursor-not-allowed";

    if (showResult) {
      if (isCorrect) {
        return `${baseClasses} bg-green-100 dark:bg-green-900/50 border-green-500 text-green-800 dark:text-green-200 ${disabledClasses}`;
      }
      if (isSelected && !isCorrect) {
        return `${baseClasses} bg-red-100 dark:bg-red-900/50 border-red-500 text-red-800 dark:text-red-200 ${disabledClasses}`;
      }
      return `${baseClasses} bg-gray-100 dark:bg-gray-700/50 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-400 ${disabledClasses}`;
    }

    if (isSelected) {
      return `${baseClasses} bg-blue-100 dark:bg-blue-900/50 border-blue-500 text-blue-800 dark:text-blue-200 ring-2 ring-blue-500/50 ${disabledClasses}`;
    }

    return `${baseClasses} bg-white dark:bg-gray-800/50 border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-300 ${disabledClasses}`;
  };
  
  const CorrectIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600 dark:text-green-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  );

  const IncorrectIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600 dark:text-red-400" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
    </svg>
  );

  return (
    <button onClick={onClick} className={getButtonClasses()} disabled={disabled}>
      <span>{optionText}</span>
      {showResult && isCorrect && <CorrectIcon />}
      {showResult && isSelected && !isCorrect && <IncorrectIcon />}
    </button>
  );
};
