import { GoogleGenAI, Type } from "@google/genai";
import { Quiz, QuizType } from '../types';

const getPromptForQuizType = (quizType: QuizType): string => {
  switch (quizType) {
    case QuizType.Grammar:
      return "Generate a single, intermediate-level multiple-choice English grammar quiz question. The question should focus on common grammatical mistakes like verb tenses, prepositions, or articles. Provide four distinct options. Ensure only one option is correct. The 'question' field should contain a sentence with a blank space represented by '___'. The 'options' should be an array of four strings to fill the blank. The 'answer' must be the exact text of the correct option. The 'explanation' should briefly clarify the grammatical rule.";
    case QuizType.Vocabulary:
      return "Generate a single, intermediate-level multiple-choice English vocabulary quiz question. The question should ask for the synonym or definition of a word. Provide four distinct options. Ensure only one option is correct. The 'question' field should be phrased as 'What is the best synonym for the word \"...\"?' or 'Which word best completes the sentence: \"... ___ ...\"?'. The 'options' should be an array of four words. The 'answer' must be the exact text of the correct option. The 'explanation' should provide a definition of the correct word and why it fits.";
    case QuizType.Reading:
      return "Generate a short English paragraph (2-4 sentences) suitable for an intermediate learner, followed by a multiple-choice comprehension question about the paragraph. Provide four distinct options based on the text. Ensure only one option is correct. The 'question' field must contain both the paragraph and the question. The 'options' should be an array of four strings. The 'answer' must be the exact text of the correct option. The 'explanation' should clarify why the answer is correct by referencing the provided paragraph.";
    case QuizType.Listening:
      return "Generate content for a single English listening comprehension quiz for an intermediate learner. Create a short, engaging paragraph (2-4 sentences) about a simple topic. This paragraph will be converted to audio. Then, create a single multiple-choice question that tests comprehension of the paragraph. Provide four distinct options. Ensure only one option is correct. The 'listeningText' field should contain the paragraph. The 'question' field must contain ONLY the question about the paragraph. The 'explanation' should clarify why the answer is correct by referencing the paragraph.";
    default:
      throw new Error("Invalid quiz type specified.");
  }
};


const quizSchema = {
    type: Type.OBJECT,
    properties: {
        listeningText: {
            type: Type.STRING,
            description: "The text paragraph for the listening comprehension part. This is only required for listening quizzes.",
            nullable: true,
        },
        question: {
            type: Type.STRING,
            description: "The quiz question. For reading/listening, it's the question about the text. For grammar, it's the sentence with a blank.",
        },
        options: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "An array of 4 multiple-choice options.",
        },
        answer: {
            type: Type.STRING,
            description: "The exact text of the correct option.",
        },
        explanation: {
            type: Type.STRING,
            description: "A brief explanation of why the answer is correct."
        },
    },
    required: ["question", "options", "answer", "explanation"],
};

export const generateQuiz = async (quizType: QuizType): Promise<Quiz> => {
  if (!import.meta.env.VITE_GEMINI_API_KEY) {
    throw new Error("Gemini API key (VITE_GEMINI_API_KEY) is not configured.");
  }
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
  
  const prompt = getPromptForQuizType(quizType);
  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: quizSchema,
            temperature: 1.0,
        }
    });
    
    const jsonText = response.text.trim();
    const quizData = JSON.parse(jsonText);

    // Basic validation
    if (!quizData.question || !Array.isArray(quizData.options) || !quizData.answer || !quizData.explanation) {
        throw new Error("Received malformed quiz data from API.");
    }
    if (quizType === QuizType.Listening && !quizData.listeningText) {
        throw new Error("Listening quiz is missing the 'listeningText' field from API.");
    }

    return quizData as Quiz;

  } catch (error) {
    console.error("Error generating quiz from Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate quiz with Gemini: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while fetching the quiz from Gemini.");
  }
};
