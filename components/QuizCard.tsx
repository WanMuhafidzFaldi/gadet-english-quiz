import React from 'react';
import { Quiz, GameState, QuizType } from '../types';
import { OptionButton } from './OptionButton';

interface QuizCardProps {
  quiz: Quiz;
  gameState: GameState;
  selectedAnswer: string | null;
  isCorrect: boolean | null;
  onAnswerSelect: (answer: string) => void;
  onCheckAnswer: () => void;
  onNextQuestion: () => void;
  currentQuizType: QuizType | null;
  audioUrl: string | null;
  isTtsLoading: boolean;
}

const AudioPlayer: React.FC<{ audioUrl: string | null; isLoading: boolean; }> = ({ audioUrl, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-full h-14 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center px-4 animate-pulse">
        <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
        <div className="flex-grow h-2 bg-gray-300 dark:bg-gray-600 rounded-full mx-4"></div>
        <span className="text-sm text-gray-500 dark:text-gray-400">Generating...</span>
      </div>
    );
  }

  if (audioUrl) {
    return (
      <audio
        controls
        src={audioUrl}
        className="w-full"
        aria-label="Listening comprehension audio"
      >
        Your browser does not support the audio element.
      </audio>
    );
  }

  return (
    <div className="w-full h-14 bg-red-100 dark:bg-red-900/30 border border-red-300 dark:border-red-700 rounded-lg flex items-center px-4">
       <span className="text-sm text-red-700 dark:text-red-200">Failed to load audio. You can still answer the question below.</span>
    </div>
  );
};


export const QuizCard: React.FC<QuizCardProps> = ({
  quiz,
  gameState,
  selectedAnswer,
  isCorrect,
  onAnswerSelect,
  onCheckAnswer,
  onNextQuestion,
  currentQuizType,
  audioUrl,
  isTtsLoading,
}) => {
  const showResult = gameState === GameState.Answered;
  
  return (
    <div className="w-full bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 animate-fade-in-up">
      
      {currentQuizType === QuizType.Listening && (
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2" id="audio-label">
            Listen to the audio and answer the question below.
          </h3>
          <AudioPlayer audioUrl={audioUrl} isLoading={isTtsLoading} />
        </div>
      )}
      
      <p className="text-lg md:text-xl font-medium text-gray-800 dark:text-gray-200 whitespace-pre-wrap leading-relaxed mb-6">
        {quiz.question}
      </p>
      
      <div className="space-y-3 mb-6">
        {quiz.options.map((option, index) => (
          <OptionButton
            key={index}
            optionText={option}
            isSelected={selectedAnswer === option}
            isCorrect={option === quiz.answer}
            showResult={showResult}
            onClick={() => onAnswerSelect(option)}
            disabled={showResult}
          />
        ))}
      </div>

      {showResult && (
        <div className={`p-4 rounded-lg my-4 animate-fade-in ${isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
          <h4 className={`font-bold ${isCorrect ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
            {isCorrect ? 'Correct!' : 'Not quite...'}
          </h4>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{quiz.explanation}</p>
        </div>
      )}

      <div className="mt-6">
        {gameState === GameState.Playing ? (
          <button
            onClick={onCheckAnswer}
            disabled={!selectedAnswer}
            className="w-full px-6 py-3 text-base font-semibold text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-800 disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300"
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={onNextQuestion}
            className="w-full px-6 py-3 text-base font-semibold text-white bg-green-600 rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-offset-gray-800 transition-all duration-300"
          >
            Next Question
          </button>
        )}
      </div>
    </div>
  );
};
