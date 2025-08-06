import React from 'react';
import { QuizType } from '../types';

interface QuizTypeSelectorProps {
  onSelectQuiz: (quizType: QuizType) => void;
}

const quizTypes = [
  { type: QuizType.Grammar, icon: ' G ' },
  { type: QuizType.Vocabulary, icon: ' V ' },
  { type: QuizType.Reading, icon: ' R ' },
  { 
    type: QuizType.Listening, 
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
      </svg>
    ) 
  },
];

const TypeButton: React.FC<{ type: QuizType, icon: React.ReactNode, onClick: () => void }> = ({ type, icon, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full text-left p-6 flex items-center space-x-4 bg-white dark:bg-gray-800/50 rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 border border-gray-200 dark:border-gray-700"
    >
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 rounded-lg font-bold text-xl">
        {icon}
      </div>
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{type}</h3>
        <p className="text-gray-500 dark:text-gray-400 text-sm">Test your {type.toLowerCase()} skills.</p>
      </div>
       <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 ml-auto text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
       </svg>
    </button>
  );
};


export const QuizTypeSelector: React.FC<QuizTypeSelectorProps> = ({ onSelectQuiz }) => {
  return (
    <div className="w-full pt-8 border-t border-gray-200/80 dark:border-gray-700/60">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Choose a Category</h3>
        <p className="mt-1 text-md text-gray-600 dark:text-gray-400">Finally, select a quiz type to start.</p>
      </div>
      <div className="space-y-4">
        {quizTypes.map(({ type, icon }) => (
          <TypeButton
            key={type}
            type={type}
            icon={icon}
            onClick={() => onSelectQuiz(type)}
          />
        ))}
      </div>
    </div>
  );
};
