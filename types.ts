export enum AIProvider {
  Gemini = 'Gemini',
  OpenAI = 'OpenAI',
  Ollama = 'Ollama',
}

export enum TTSProvider {
  OpenAI = 'OpenAI',
  EdgeTTS = 'EdgeTTS',
  Gemini = 'Gemini',
}

export enum QuizType {
  Grammar = 'Grammar',
  Vocabulary = 'Vocabulary',
  Reading = 'Reading Comprehension',
  Listening = 'Listening Comprehension',
}

export interface Quiz {
  question: string;
  options: string[];
  answer: string;
  explanation: string;
  listeningText?: string; // For Listening Comprehension quizzes
}

export enum GameState {
  Selecting,
  Loading,
  Playing,
  Answered,
  Error,
}
