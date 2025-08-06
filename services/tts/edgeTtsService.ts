// This URL should point to your local or self-hosted Edge TTS server endpoint.
// It is configured to be compatible with the OpenAI TTS API structure.
const EDGE_TTS_URL = import.meta.env.VITE_EDGE_TTS_URL || 'http://localhost:5050';

export const generateSpeech = async (text: string): Promise<Blob> => {
  try {
    const response = await fetch(`${EDGE_TTS_URL}/v1/audio/speech`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_EDGE_TTS_API_KEY || ''}`, // Optional, if your Edge TTS server requires an API key
      },
      // This body structure mirrors the OpenAI TTS API request for compatibility.
      body: JSON.stringify({
        model: "tts-1", // model may be ignored by your server, but included for compatibility
        input: text,
        voice: "echo", // voice may be ignored by your server, but included for compatibility
      }),
    });

    if (!response.ok) {
      // Try to parse a JSON error response, similar to OpenAI's
      const errorData = await response.json().catch(() => ({}));
      const errorMessage = errorData?.error?.message || response.statusText || 'Unknown error';
      throw new Error(`Edge TTS API error: ${response.status} - ${errorMessage}`);
    }

    const audioBlob = await response.blob();
    // A check to ensure we didn't get an error message as a text/html/json response
    if (!audioBlob.type.startsWith('audio/')) {
        const errorText = await audioBlob.text().catch(()=> 'Could not read response body.');
        throw new Error(`Edge TTS server returned an invalid content type '${audioBlob.type}'. Response: ${errorText}`);
    }

    return audioBlob;

  } catch (error) {
    console.error("Error generating speech from Edge TTS API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate audio with Edge TTS: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while generating audio from Edge TTS.");
  }
};

