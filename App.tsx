import React, { useState, useCallback, useEffect } from 'react';
import { Quiz, QuizType, GameState, AIProvider, TTSProvider } from './types';
import { generateQuiz as generateGeminiQuiz } from './services/geminiService';
import { generateQuiz as generateOpenAIQuiz } from './services/openaiService';
import { generateQuiz as generateOllamaQuiz } from './services/ollamaService';
import { generateSpeech as generateOpenAiSpeech } from './services/tts/openaiTtsService';
import { generateSpeech as generateEdgeSpeech } from './services/tts/edgeTtsService';
import { generateSpeech as generateGeminiSpeech } from './services/tts/geminiTtsService';
import { Header } from './components/Header';
import { QuizTypeSelector } from './components/QuizTypeSelector';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { QuizCard } from './components/QuizCard';
import { SettingsPanel } from './components/SettingsPanel';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Selecting);
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [currentQuizType, setCurrentQuizType] = useState<QuizType | null>(null);
  const [aiProvider, setAiProvider] = useState<AIProvider>(AIProvider.Gemini);
  
  const [ttsProvider, setTtsProvider] = useState<TTSProvider>(TTSProvider.OpenAI);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isTtsLoading, setIsTtsLoading] = useState(false);

  // Clean up audio object URL to prevent memory leaks
  useEffect(() => {
    return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioUrl]);

  const handleGenerateAudio = useCallback(async (text: string) => {
    setIsTtsLoading(true);
    setAudioUrl(null);
    try {
      let audioBlob: Blob;
      switch (ttsProvider) {
        case TTSProvider.EdgeTTS:
          audioBlob = await generateEdgeSpeech(text);
          break;
        case TTSProvider.Gemini:
          audioBlob = await generateGeminiSpeech(text);
          break;
        case TTSProvider.OpenAI:
        default:
          audioBlob = await generateOpenAiSpeech(text);
          break;
      }
      const url = URL.createObjectURL(audioBlob);
      setAudioUrl(url);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate audio.';
      setError((prevError) => prevError ? `${prevError}\n${errorMessage}` : errorMessage);
      // We don't set game state to Error here to allow the quiz to still be attempted without audio
    } finally {
      setIsTtsLoading(false);
    }
  }, [ttsProvider]);
  
  const handleFetchQuiz = useCallback(async (quizType: QuizType) => {
    setGameState(GameState.Loading);
    setCurrentQuizType(quizType);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setQuiz(null);
    setError(null);
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
      setAudioUrl(null);
    }

    try {
      let newQuiz: Quiz;
      switch (aiProvider) {
        case AIProvider.OpenAI:
          newQuiz = await generateOpenAIQuiz(quizType);
          break;
        case AIProvider.Ollama:
          newQuiz = await generateOllamaQuiz(quizType);
          break;
        case AIProvider.Gemini:
        default:
          newQuiz = await generateGeminiQuiz(quizType);
          break;
      }
      setQuiz(newQuiz);
      setGameState(GameState.Playing);

      if (quizType === QuizType.Listening && newQuiz.listeningText) {
        await handleGenerateAudio(newQuiz.listeningText);
      }
      
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setGameState(GameState.Error);
    }
  }, [aiProvider, handleGenerateAudio, audioUrl]);

  const handleCheckAnswer = () => {
    if (selectedAnswer && quiz) {
      const correct = selectedAnswer === quiz.answer;
      setIsCorrect(correct);
      setGameState(GameState.Answered);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuizType) {
      handleFetchQuiz(currentQuizType);
    }
  };
  
  const handleTryAgain = () => {
    if (currentQuizType) {
      handleFetchQuiz(currentQuizType);
    } else {
      setGameState(GameState.Selecting);
      setError(null);
    }
  }

  const handleReturnToMenu = () => {
    setGameState(GameState.Selecting);
    setQuiz(null);
    setError(null);
    setCurrentQuizType(null);
  };


  const renderContent = () => {
    switch (gameState) {
      case GameState.Loading:
        return <LoadingSpinner />;
      case GameState.Error:
        return <ErrorDisplay message={error || 'Failed to generate quiz.'} onTryAgain={handleTryAgain} />;
      case GameState.Playing:
      case GameState.Answered:
        return quiz ? (
          <QuizCard
            quiz={quiz}
            gameState={gameState}
            selectedAnswer={selectedAnswer}
            isCorrect={isCorrect}
            onAnswerSelect={setSelectedAnswer}
            onCheckAnswer={handleCheckAnswer}
            onNextQuestion={handleNextQuestion}
            currentQuizType={currentQuizType}
            audioUrl={audioUrl}
            isTtsLoading={isTtsLoading}
          />
        ) : <LoadingSpinner />; // Show spinner if quiz is null in playing state (e.g., during TTS generation)
      case GameState.Selecting:
      default:
        return (
           <div className="w-full animate-fade-in">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">Start a New Quiz</h2>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">First, select the AI engine to power your questions.</p>
              </div>

              <div className="max-w-lg mx-auto p-1.5 bg-gray-200 dark:bg-gray-700/50 rounded-xl flex items-center space-x-1.5 mb-10">
                <button
                  onClick={() => setAiProvider(AIProvider.Gemini)}
                  className={`w-full px-4 py-2 text-md font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 ${aiProvider === AIProvider.Gemini ? 'bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-300 shadow-md' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300/50 dark:hover:bg-gray-600/50'}`}
                  aria-pressed={aiProvider === AIProvider.Gemini}
                >
                  <img src="https://www.gstatic.com/images/branding/product/1x/gemini_48dp.png" alt="Gemini" className="w-5 h-5"/>
                  <span>Gemini</span>
                </button>
                <button
                  onClick={() => setAiProvider(AIProvider.OpenAI)}
                  className={`w-full px-4 py-2 text-md font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 ${aiProvider === AIProvider.OpenAI ? 'bg-white dark:bg-gray-800 text-green-600 dark:text-green-400 shadow-md' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300/50 dark:hover:bg-gray-600/50'}`}
                   aria-pressed={aiProvider === AIProvider.OpenAI}
                >
                  <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current"><title>OpenAI</title><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-2.9034c-.2333-1.0024-.6268-1.956-1.149-2.8123a6.0037 6.0037 0 0 0-4.383-2.3484c-.84-.1632-1.705-.253-2.583-.253s-1.7429.0898-2.5829.253a6.0037 6.0037 0 0 0-4.383 2.3484 5.9467 5.9467 0 0 0-1.149 2.8123 5.9847 5.9847 0 0 0-.5156 2.9034 5.9447 5.9447 0 0 0 .5156 2.9034c.2332 1.0023.6267 1.956 1.149 2.8122a6.0037 6.0037 0 0 0 4.383 2.3484c.84.1632 1.7049.253 2.5829.253s1.743-.0898 2.583-.253a6.0037 6.0037 0 0 0 4.383-2.3484c.5222-.8562.9157-1.81 1.149-2.8122a5.9847 5.9847 0 0 0 .5157-2.9034M8.354 13.5255a.39.39 0 0 1-.39-.39V9.2452a.39.39 0 0 1 .39-.39h1.5362a.39.39 0 0 1 .39.39v3.8903a.39.39 0 0 1-.39.39H8.354zm2.1438.0165a.39.39 0 0 1-.39-.39V9.2617a.39.39 0 0 1 .39-.39h1.5362a.39.39 0 0 1 .39.39v3.8903a.39.39 0 0 1-.39.39h-1.5362zM12.98 12.72a.39.39 0 0 1-.39-.39V9.6192a.39.39 0 0 1 .39-.39h1.5362a.39.39 0 0 1 .39.39v2.7116a.39.39 0 0 1-.39.39H12.98zm2.1439-2.7365a.39.39 0 0 1-.39-.39V8.0472a.39.39 0 0 1 .39-.39h1.5362a.39.39 0 0 1 .39.39v1.5461a.39.39 0 0 1-.39.39h-1.5362zm2.1438 2.333a.39.39 0 0 1-.39-.39v-3.1a.39.39 0 0 1 .39-.39h1.5361a.39.39 0 0 1 .39.39v3.1a.39.39 0 0 1-.39.39h-1.5361z"/></svg>
                  <span>OpenAI</span>
                </button>
                 <button
                  onClick={() => setAiProvider(AIProvider.Ollama)}
                  className={`w-full px-4 py-2 text-md font-semibold rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 ${aiProvider === AIProvider.Ollama ? 'bg-white dark:bg-gray-800 text-orange-600 dark:text-orange-400 shadow-md' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-300/50 dark:hover:bg-gray-600/50'}`}
                   aria-pressed={aiProvider === AIProvider.Ollama}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm0 8a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2zM6 7a1 1 0 11-2 0 1 1 0 012 0zm-2 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                  </svg>
                  <span>Ollama</span>
                </button>
              </div>

              <QuizTypeSelector onSelectQuiz={handleFetchQuiz} />
        </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900/40 dark:to-gray-900 text-gray-800 dark:text-gray-200 flex flex-col items-center p-4 transition-colors duration-500">
      <Header 
        onHomeClick={handleReturnToMenu} 
        showHomeButton={gameState !== GameState.Selecting}
        onSettingsClick={() => setIsSettingsOpen(true)}
        showSettingsButton={gameState === GameState.Selecting}
      />
      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        selectedProvider={ttsProvider}
        onSelectProvider={setTtsProvider}
      />
      <main className="w-full max-w-2xl mx-auto flex-grow flex flex-col justify-center">
        {renderContent()}
      </main>
      <footer className="text-center py-4 text-xs text-gray-500 dark:text-gray-400">
        <p>Powered by AI. Quizzes are AI-generated and may occasionally contain errors.</p>
      </footer>
    </div>
  );
};

export default App;
