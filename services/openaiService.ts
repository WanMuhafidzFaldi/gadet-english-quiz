import { Quiz, QuizType } from '../types';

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

const SYSTEM_PROMPT = `You are an expert English teacher creating a quiz. Generate a single question based on the user's request. Your response MUST be a valid JSON object.
- For Grammar, Reading, and Vocabulary, use this structure: { "question": "...", "options": [...], "answer": "...", "explanation": "..." }
- For Listening Comprehension, use this structure: { "listeningText": "The paragraph to be spoken.", "question": "The question about the paragraph.", "options": [...], "answer": "...", "explanation": "..." }
- The 'question' for reading quizzes should contain both the paragraph and the question.
- The 'question' for grammar quizzes should contain a '___' for the blank.
`;

export const generateQuiz = async (quizType: QuizType): Promise<Quiz> => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const openAIDomain = import.meta.env.VITE_OPENAI_API_DOMAIN;
  if (!apiKey) {
    throw new Error("OpenAI API key (VITE_OPENAI_API_KEY) is not configured.");
  }

  const userPrompt = getPromptForQuizType(quizType);

  try {
    const response = await fetch(`${openAIDomain}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" },
        temperature: 1.0,
      })
    });

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData?.error?.message || 'Unknown error';
        throw new Error(`OpenAI API error: ${response.status} ${response.statusText} - ${errorMessage}`);
    }

    const data = await response.json();
    const quizData = JSON.parse(data.choices[0].message.content);

    // Basic validation
    if (!quizData.question || !Array.isArray(quizData.options) || !quizData.answer || !quizData.explanation) {
      throw new Error("Received malformed quiz data from OpenAI API.");
    }
     if (quizType === QuizType.Listening && !quizData.listeningText) {
        throw new Error("Listening quiz is missing the 'listeningText' field from OpenAI API.");
    }
    
    return quizData as Quiz;

  } catch (error) {
    console.error("Error generating quiz from OpenAI API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate quiz with OpenAI: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while fetching the quiz from OpenAI.");
  }
};