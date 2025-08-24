# RealTimeVoicebot 🎤🤖

A real-time voice conversation application that enables users to have natural voice conversations with AI assistants using OpenAI's Realtime API. The application features multiple AI voice characters, real-time audio streaming, and a beautiful modern UI.

## 🌟 Features

### 🎭 Voice Character Selection

- **Alloy**: Warm, friendly voice with natural conversational tone
- **Echo**: Clear, professional voice perfect for business conversations
- **Shimmer**: Smooth, melodic voice with gentle and calming tone

### 🎵 Real-time Voice Communication

- Real-time audio streaming between user and AI
- Voice Activity Detection (VAD) for natural conversation flow
- Automatic audio processing and playback
- Interruption handling for natural conversation

### 🎨 Modern UI/UX

- Beautiful gradient backgrounds and glassmorphism design
- Smooth animations using Framer Motion
- Real-time voice visualization with animated wave bars
- Connection status indicators
- Responsive design for all devices

### 🔧 Technical Features

- WebSocket-based real-time communication
- Audio recording and streaming capabilities
- Error handling and logging
- Session management
- Cross-platform compatibility

## 🏗️ Architecture

```
RealTimeVoicebot/
├── Backend/                 # WebSocket server & OpenAI integration
│   ├── index.js            # Main WebSocket server
│   ├── middleware/         # Error handling middleware
│   ├── util/              # Logging utilities
│   └── package.json       # Backend dependencies
├── Frontend/              # React application
│   ├── src/
│   │   ├── App.jsx        # Main application component
│   │   ├── lib/wavtools/  # Audio processing utilities
│   │   └── main.jsx       # Application entry point
│   └── package.json       # Frontend dependencies
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key
- Modern browser with microphone support

### 1. Clone the Repository

```bash
git clone <repository-url>
cd RealTimeVoicebot
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file in the Backend directory:

```env
OPENAI_API_KEY=your_openai_api_key_here
WS_PORT=8080
NODE_ENV=development
```

Start the backend server:

```bash
npm run dev
```

The WebSocket server will start on `ws://localhost:8080`

### 3. Frontend Setup

```bash
cd Frontend
npm install
```

Create a `.env` file in the Frontend directory (optional):

```env
VITE_WSS_URL=ws://localhost:8080
```

Start the frontend development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Usage

1. **Select a Voice Character**: Choose from Alloy, Echo, or Shimmer
2. **Start Conversation**: Click "Start Conversation" to begin
3. **Talk Naturally**: The AI will listen and respond in real-time
4. **End Call**: Click the "End Call" button to finish the session

## 🔧 Configuration

### Backend Configuration

The backend can be configured through environment variables:

- `OPENAI_API_KEY`: Your OpenAI API key (required)
- `WS_PORT`: WebSocket server port (default: 8080)
- `NODE_ENV`: Environment mode (development/production)

### Frontend Configuration

The frontend can be configured through:

- Environment variables in `.env` file
- URL parameters: `?wss=ws://your-server:port`

## 📦 Dependencies

### Backend Dependencies

- `@openai/realtime-api-beta`: OpenAI Realtime API client
- `express`: Web framework
- `ws`: WebSocket server
- `cors`: Cross-origin resource sharing
- `dotenv`: Environment variable management
- `winston`: Logging framework
- `nodemon`: Development server

### Frontend Dependencies

- `react`: UI framework
- `@openai/realtime-api-beta`: OpenAI Realtime API client
- `framer-motion`: Animation library
- `lucide-react`: Icon library
- `tailwindcss`: CSS framework
- `vite`: Build tool and dev server

## 🎵 Audio Processing

The application uses custom audio processing tools:

- **WavRecorder**: Handles microphone input and audio recording
- **WavStreamPlayer**: Manages audio playback and streaming
- **AudioAnalysis**: Provides audio analysis capabilities
- **WavPacker**: Handles WAV file encoding/decoding

### Audio Specifications

- Sample Rate: 24kHz
- Format: 16-bit PCM
- Channels: Mono
- Real-time streaming with minimal latency

## 🔌 API Integration

### OpenAI Realtime API

The application integrates with OpenAI's Realtime API for:

- Real-time voice conversations
- Natural language processing
- Voice synthesis with multiple character voices
- Turn-based conversation management

### WebSocket Communication

- Real-time bidirectional communication
- Audio data streaming
- Session management
- Error handling and reconnection

## 🎨 UI Components

### Character Selection

- Interactive character cards with hover effects
- Voice character descriptions
- Smooth selection animations

### Voice Animation

- Real-time voice visualization
- Animated wave bars during speech
- Speaking indicators
- Connection status display

### Call Controls

- Recording status indicators
- End call functionality
- Connection status badges

## 🛠️ Development

### Running in Development Mode

Backend:

```bash
cd Backend
npm run dev
```

Frontend:

```bash
cd Frontend
npm run dev
```

### Building for Production

Frontend:

```bash
cd Frontend
npm run build
```

### Code Structure

The application follows a modular architecture:

- **Backend**: WebSocket server with OpenAI integration
- **Frontend**: React application with audio processing
- **Shared**: Audio processing utilities and WebSocket communication

## 🔍 Troubleshooting

### Common Issues

1. **Microphone Access Denied**

   - Ensure browser has microphone permissions
   - Check HTTPS requirement for microphone access

2. **WebSocket Connection Failed**

   - Verify backend server is running
   - Check WebSocket URL configuration
   - Ensure firewall allows WebSocket connections

3. **Audio Not Playing**

   - Check browser audio settings
   - Verify audio device is properly connected
   - Ensure browser supports Web Audio API

4. **OpenAI API Errors**
   - Verify API key is correct and has sufficient credits
   - Check API rate limits
   - Ensure API key has access to Realtime API

### Debug Mode

Enable debug logging by setting `NODE_ENV=development` in the backend environment.

## 📝 Logging

The application uses Winston for comprehensive logging:

- Daily rotating log files
- Console output for development
- Error tracking and debugging
- Performance monitoring

## 🔒 Security Considerations

- API keys are stored in environment variables
- WebSocket connections are validated
- Audio data is processed locally when possible
- HTTPS is recommended for production deployment

## 🚀 Deployment

### Backend Deployment

1. Set production environment variables
2. Use PM2 or similar process manager
3. Configure reverse proxy (nginx/Apache)
4. Enable HTTPS for secure connections

### Frontend Deployment

1. Build the application: `npm run build`
2. Deploy to static hosting (Vercel, Netlify, etc.)
3. Configure environment variables
4. Set up custom domain if needed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- OpenAI for the Realtime API
- React team for the amazing framework
- Framer Motion for smooth animations
- The open-source community for various tools and libraries

## 📞 Support

For support and questions:

- Create an issue in the repository
- Check the troubleshooting section
- Review the documentation

---

**Made with ❤️ for real-time voice conversations**
