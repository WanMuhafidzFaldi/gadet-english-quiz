# Gadet Quiz - AI-Powered English Learning Quiz App

An interactive English learning quiz application powered by multiple AI providers, featuring grammar, vocabulary, reading comprehension, and listening comprehension quizzes with text-to-speech capabilities.

## Features

- 🧠 **Multiple AI Providers**: Support for Gemini, OpenAI, and Ollama
- 📚 **Four Quiz Types**:
  - Grammar (verb tenses, prepositions, articles)
  - Vocabulary (synonyms, definitions, context)
  - Reading Comprehension (paragraph-based questions)
  - Listening Comprehension (audio-based questions)
- 🔊 **Text-to-Speech**: Multiple TTS providers (OpenAI, EdgeTTS, Gemini)
- 🎨 **Modern UI**: Responsive design with dark/light mode support
- ⚙️ **Configurable**: Easy provider switching through settings

## Prerequisites

- **Node.js** (v16 or higher)
- **API Keys** for your chosen providers (see Configuration section)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd gadet-quiz-master
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables (see Configuration section below)

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the provided local URL (typically `http://localhost:5173`)

## Configuration

Create a `.env.local` file in the project root based on the provided `.env.sample` file. Configure the providers you want to use:

### AI Providers (for quiz generation)

#### Gemini (Default)
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

#### OpenAI
```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_OPENAI_API_DOMAIN=https://api.openai.com
```

#### Ollama (Local AI)
```env
VITE_OLLAMA_URL=http://localhost:11434
VITE_OLLAMA_MODEL=gemma3:12b
```

### TTS Providers (for listening comprehension)

#### OpenAI TTS (Default)
```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_OPENAI_API_DOMAIN=https://api.openai.com
```

#### Edge TTS (Self-hosted)
```env
VITE_EDGE_TTS_URL=http://localhost:5050
VITE_EDGE_TTS_API_KEY=your_edge_tts_api_key_here
```

**Note**: Gemini TTS is not currently implemented due to API limitations.

## Project Structure

```
gadet-quiz-master/
├── components/           # React components
│   ├── ErrorDisplay.tsx
│   ├── Header.tsx
│   ├── LoadingSpinner.tsx
│   ├── OptionButton.tsx
│   ├── QuizCard.tsx
│   ├── QuizTypeSelector.tsx
│   └── SettingsPanel.tsx
├── services/            # API service layers
│   ├── geminiService.ts    # Gemini AI integration
│   ├── ollamaService.ts    # Ollama integration
│   ├── openaiService.ts    # OpenAI integration
│   └── tts/               # Text-to-speech services
│       ├── edgeTtsService.ts
│       ├── geminiTtsService.ts
│       └── openaiTtsService.ts
├── App.tsx             # Main application component
├── types.ts            # TypeScript type definitions
├── index.tsx           # Application entry point
└── vite.config.ts      # Vite configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Usage

1. **Select Quiz Type**: Choose from Grammar, Vocabulary, Reading, or Listening Comprehension
2. **Configure Providers**: Use the settings panel to switch between AI and TTS providers
3. **Take Quiz**: Answer multiple-choice questions with immediate feedback
4. **Listen (Listening Quiz)**: Audio will be automatically generated and played for listening comprehension quizzes
5. **Get Explanations**: View detailed explanations for correct answers

## API Provider Setup

### Gemini AI
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Generate an API key
3. Add it to your `.env.local` as `VITE_GEMINI_API_KEY`

### OpenAI
1. Visit [OpenAI API](https://platform.openai.com/api-keys)
2. Generate an API key
3. Add it to your `.env.local` as `VITE_OPENAI_API_KEY`

### Ollama (Local AI)
1. Install [Ollama](https://ollama.com/)
2. Pull a model: `ollama pull gemma3:12b`
3. Start Ollama service
4. Configure `VITE_OLLAMA_URL` and `VITE_OLLAMA_MODEL`

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Troubleshooting

### Common Issues

1. **API Key Errors**: Ensure all required environment variables are set in `.env.local`
2. **Ollama Connection Issues**: Verify Ollama is running and accessible at the configured URL
3. **TTS Not Working**: Check that your chosen TTS provider is properly configured
4. **Build Errors**: Ensure all dependencies are installed with `npm install`

### Environment Variable Naming

All environment variables use the `VITE_` prefix as required by Vite for client-side access.
