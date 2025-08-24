# VoiceBot Frontend

A real-time voice bot frontend built with React, featuring voice character selection and real-time audio communication.

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:5173`

## Features

- **Voice Character Selection**: Choose from 6 different AI voices (Alloy, Echo, Fable, Onyx, Nova, Shimmer)
- **Real-time Voice Communication**: Talk with AI using your microphone
- **Beautiful Animations**: Smooth transitions and voice visualization using Framer Motion
- **Connection Status**: Real-time connection status indicators
- **Audio Controls**: Mute/unmute and session management
- **Conversation Transcript**: View the conversation history

## Voice Characters

- **Alloy**: A warm and friendly voice
- **Echo**: A clear and professional voice
- **Fable**: A storytelling voice
- **Onyx**: A deep and authoritative voice
- **Nova**: A bright and energetic voice
- **Shimmer**: A soft and gentle voice

## How to Use

1. **Select a Voice**: Choose your preferred AI voice character
2. **Create Bot**: Click "Create Bot" to start the session
3. **Start Talking**: The AI will listen and respond in real-time
4. **End Session**: Click the red phone button to end the conversation

## Technologies Used

- React 18
- Framer Motion (animations)
- Tailwind CSS (styling)
- Lucide React (icons)
- WavTools (audio processing)
- WebSocket (real-time communication)

## Audio Requirements

- Microphone access required
- Modern browser with Web Audio API support
- Stable internet connection for real-time communication
