# VoiceBot Backend

A real-time voice bot backend using WebSocket and OpenAI Realtime API.

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Create environment file:**
   Create a `.env` file in the root directory with:

   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5000
   WS_PORT=8080
   NODE_ENV=development
   ```

3. **Get OpenAI API Key:**

   - Go to [OpenAI Platform](https://platform.openai.com/)
   - Create an account and get your API key
   - Add it to the `.env` file

4. **Run the server:**
   ```bash
   npm run dev
   ```

## Features

- WebSocket server for real-time communication
- OpenAI Realtime API integration
- Voice character selection
- Real-time audio streaming
- Automatic voice activity detection

## API Endpoints

- `GET /` - Health check endpoint
- `WS ws://localhost:8080` - WebSocket endpoint for voice bot

## WebSocket Events

### From Frontend to Backend:

- `voice_selection` - Select voice character
- `audio_data` - Send audio data

### From Backend to Frontend:

- `audio_response` - Receive AI audio
- `text_response` - Receive AI text
- `speaking_end` - AI finished speaking
- `voice_updated` - Voice character updated
