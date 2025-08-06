export const generateSpeech = async (text: string): Promise<Blob> => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  const openAIDomain = import.meta.env.VITE_OPENAI_API_DOMAIN;
  if (!apiKey) {
    throw new Error("OpenAI API key (OPENAI_API_KEY) is not configured for TTS.");
  }

  try {
    const response = await fetch(`${openAIDomain}/v1/audio/speech`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "tts-1",
        input: text,
        voice: "alloy",
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData?.error?.message || 'Unknown error';
      throw new Error(`OpenAI TTS API error: ${response.status} ${response.statusText} - ${errorMessage}`);
    }

    const audioBlob = await response.blob();
    return audioBlob;

  } catch (error) {
    console.error("Error generating speech from OpenAI TTS API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate audio with OpenAI: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while generating audio from OpenAI.");
  }
};