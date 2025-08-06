import { Quiz, QuizType } from '../types';

const OLLAMA_URL = import.meta.env.VITE_OLLAMA_URL || 'http://localhost:11434';

const getPromptForQuizType = (quizType: QuizType): string => {
  switch (quizType) {
    case QuizType.Grammar:
      return "Generate a single, intermediate-level multiple-choice English grammar quiz question. Focus on common errors. The question should be a sentence with a '___' blank. Provide four options. Ensure only one is correct. Provide a brief explanation of the grammatical rule.";
    case QuizType.Vocabulary:
      return "Generate a single, intermediate-level multiple-choice English vocabulary quiz question about a synonym or a word in context. Provide four distinct options. Ensure only one is correct. Provide a brief explanation defining the correct word.";
    case QuizType.Reading:
      return "Generate a short English paragraph (2-4 sentences) for an intermediate learner, and a multiple-choice comprehension question about it. Provide four distinct options. Ensure only one is correct. The explanation should clarify why the answer is correct by referencing the paragraph.";
    case QuizType.Listening:
      return "Generate content for a single English listening comprehension quiz for an intermediate learner. Create a short, engaging paragraph (2-4 sentences). This paragraph will be the 'listeningText'. Then, create a single multiple-choice question testing comprehension. This will be the 'question'. Provide four options and an explanation.";
    default:
      throw new Error("Invalid quiz type specified.");
  }
};

const SYSTEM_PROMPT = `You are an expert English teacher creating a quiz. Generate a single question based on the user's request. Your response MUST be a valid JSON object following the specified structure, with no extra text or explanations before or after the JSON object.
- For Grammar, Reading, and Vocabulary, use this structure: { "question": "...", "options": ["...", "...", "...", "..."], "answer": "...", "explanation": "..." }
- For Listening Comprehension, use this structure: { "listeningText": "The paragraph to be spoken.", "question": "The question about the paragraph.", "options": ["...", "...", "...", "..."], "answer": "...", "explanation": "..." }
- The 'question' for reading quizzes should contain both the paragraph and the question.
- The 'question' for grammar quizzes should contain a '___' for the blank.`;

export const generateQuiz = async (quizType: QuizType): Promise<Quiz> => {
  const userPrompt = getPromptForQuizType(quizType);

  try {
    const response = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: import.meta.env.VITE_OLLAMA_MODEL || "gemma3:12b",
        system: SYSTEM_PROMPT,
        prompt: userPrompt,
        format: "json",
        stream: false,
      }),
    });

    if (!response.ok) {
        const errorText = await response.text().catch(() => 'Could not read error response.');
        throw new Error(`Ollama API error: ${response.status} ${response.statusText} - ${errorText}`);
    }

    const data = await response.json();
    
    // Ollama with format: 'json' and stream: false returns the JSON string in the 'response' field.
    const quizData = JSON.parse(data.response);

    // Basic validation
    if (!quizData.question || !Array.isArray(quizData.options) || quizData.options.length !== 4 || !quizData.answer || !quizData.explanation) {
      throw new Error("Received malformed or incomplete quiz data from Ollama API.");
    }
    if (quizType === QuizType.Listening && !quizData.listeningText) {
        throw new Error("Listening quiz is missing the 'listeningText' field from Ollama API.");
    }
    
    return quizData as Quiz;

  } catch (error) {
    console.error("Error generating quiz from Ollama API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate quiz with Ollama: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while fetching the quiz from Ollama.");
  }
};