# VoiceBot - Real-time AI Voice Assistant

A complete real-time voice bot application with voice character selection and OpenAI Realtime API integration.

## 🚀 Features

- **6 Voice Characters**: Choose from Alloy, Echo, Fable, Onyx, Nova, and Shimmer
- **Real-time Communication**: Talk with AI using your microphone
- **Beautiful UI**: Modern design with smooth animations using Framer Motion
- **Voice Visualization**: Real-time voice activity indicators
- **Session Management**: Start/stop conversations easily
- **Audio Controls**: Mute/unmute functionality
- **Conversation History**: View transcript of your conversation

## 📁 Project Structure

```
VoiceBot/
├── Frontend/          # React frontend application
│   ├── src/
│   │   ├── pages/     # Voice selection and bot pages
│   │   ├── lib/       # WavTools audio library
│   │   └── ...
│   └── package.json
├── Backend/           # Node.js WebSocket server
│   ├── index.js       # Main server file
│   ├── middleware/    # Error handling
│   └── package.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+
- OpenAI API key
- Microphone access

### 1. Backend Setup

```bash
cd Backend

# Install dependencies
npm install

# Create .env file
echo "OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
WS_PORT=8080
NODE_ENV=development" > .env

# Start the server
npm run dev
```

### 2. Frontend Setup

```bash
cd Frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

### 3. Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an account and get your API key
3. Add it to the Backend `.env` file

## 🎯 How to Use

1. **Start both servers** (Backend on port 5000/8080, Frontend on port 5173)
2. **Open browser** to `http://localhost:5173`
3. **Select a voice character** from the available options
4. **Click "Create Bot"** to start the session
5. **Allow microphone access** when prompted
6. **Start talking** - the AI will respond in real-time
7. **End session** by clicking the red phone button

## 🔧 Configuration

### Backend Environment Variables

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000              # HTTP server port
WS_PORT=8080           # WebSocket server port
NODE_ENV=development
```

### Frontend Configuration

The frontend automatically connects to `ws://localhost:8080` for WebSocket communication.

## 🎨 Voice Characters

| Character   | Description                  |
| ----------- | ---------------------------- |
| **Alloy**   | Warm and friendly voice      |
| **Echo**    | Clear and professional voice |
| **Fable**   | Storytelling voice           |
| **Onyx**    | Deep and authoritative voice |
| **Nova**    | Bright and energetic voice   |
| **Shimmer** | Soft and gentle voice        |

## 🛡️ Troubleshooting

### Common Issues

1. **Microphone not working**

   - Check browser permissions
   - Ensure microphone is not used by other applications

2. **Connection failed**

   - Verify both servers are running
   - Check OpenAI API key is valid
   - Ensure ports 5000, 8080, and 5173 are available

3. **Audio quality issues**
   - Use a good quality microphone
   - Check internet connection stability
   - Close other audio applications

### Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🚀 Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Deploy to services like:
   - Heroku
   - Railway
   - DigitalOcean
   - AWS

### Frontend Deployment

1. Build the project: `npm run build`
2. Deploy to services like:
   - Vercel
   - Netlify
   - GitHub Pages

## 📝 API Documentation

### WebSocket Events

#### Frontend → Backend

- `voice_selection`: Select voice character
- `audio_data`: Send audio data

#### Backend → Frontend

- `audio_response`: Receive AI audio
- `text_response`: Receive AI text
- `speaking_end`: AI finished speaking
- `voice_updated`: Voice character updated

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- OpenAI for the Realtime API
- WavTools for audio processing
- Framer Motion for animations
- Tailwind CSS for styling
