import React from 'react';

interface LoadingSpinnerProps {
  primaryText?: string;
  secondaryText?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  primaryText = "Generating your quiz...",
  secondaryText = "Our AI is crafting the perfect question for you!",
}) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8 text-center">
      <svg
        className="animate-spin h-12 w-12 text-blue-600 dark:text-blue-400"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      <p className="text-lg font-medium text-gray-700 dark:text-gray-300">{primaryText}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">{secondaryText}</p>
    </div>
  );
};
