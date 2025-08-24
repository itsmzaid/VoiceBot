import { useState, useEffect, useRef, useCallback } from "react";
import { RealtimeClient } from "@openai/realtime-api-beta";
// @ts-expect-error - External library without type definitions
import { WavRecorder, WavStreamPlayer } from "./lib/wavtools/index.js";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Mic, Phone } from "lucide-react";
import "./App.css";

const clientRef = { current: null };
const wavRecorderRef = { current: null };
const wavStreamPlayerRef = { current: null };

const voiceCharacters = [
  {
    id: "alloy",
    name: "Alloy",
    description: "A warm, friendly voice with a natural conversational tone",
    color: "#667eea",
    icon: "🤖",
  },
  {
    id: "echo",
    name: "Echo",
    description:
      "A clear, professional voice perfect for business conversations",
    color: "#10b981",
    icon: "🎯",
  },
  {
    id: "shimmer",
    name: "Shimmer",
    description: "A smooth, melodic voice with a gentle and calming tone",
    color: "#8b5cf6",
    icon: "✨",
  },
];

const CharacterSelection = ({ onSelectCharacter }) => {
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  return (
    <div className="character-selection">
      <motion.div
        className="selection-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Bot size={48} className="header-icon" />
        <h1>Choose Your AI Voice Assistant</h1>
        <p>Select a character to start your conversation</p>
      </motion.div>

      <motion.div
        className="characters-grid"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {voiceCharacters.map((character, index) => (
          <motion.div
            key={character.id}
            className={`character-card ${
              selectedCharacter?.id === character.id ? "selected" : ""
            }`}
            onClick={() => setSelectedCharacter(character)}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              borderColor:
                selectedCharacter?.id === character.id
                  ? character.color
                  : "transparent",
              boxShadow:
                selectedCharacter?.id === character.id
                  ? `0 0 20px ${character.color}40`
                  : "none",
            }}
          >
            <div
              className="character-icon"
              style={{ backgroundColor: character.color }}
            >
              <span className="emoji">{character.icon}</span>
            </div>
            <h3>{character.name}</h3>
            <p>{character.description}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="start-button-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <button
          className={`start-button ${
            selectedCharacter ? "active" : "disabled"
          }`}
          onClick={() =>
            selectedCharacter && onSelectCharacter(selectedCharacter)
          }
          disabled={!selectedCharacter}
          style={{
            backgroundColor: selectedCharacter
              ? selectedCharacter.color
              : "#6b7280",
            boxShadow: selectedCharacter
              ? `0 4px 15px ${selectedCharacter.color}40`
              : "none",
          }}
        >
          <Mic size={20} />
          Start Conversation with {selectedCharacter?.name || "Character"}
        </button>
      </motion.div>
    </div>
  );
};

const VoiceAnimation = ({
  isSpeaking,
  connectionStatus,
  selectedCharacter,
}) => {
  return (
    <motion.div
      className="voice-animation-container"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <motion.div
        className="voice-circle"
        animate={
          isSpeaking && connectionStatus === "connected"
            ? {
                scale: [1, 1.1, 1],
                boxShadow: [
                  `0 0 0 0 ${selectedCharacter?.color || "#667eea"}40`,
                  `0 0 0 20px ${selectedCharacter?.color || "#667eea"}20`,
                  `0 0 0 0 ${selectedCharacter?.color || "#667eea"}40`,
                ],
              }
            : {
                scale: 1,
                boxShadow: `0 0 0 0 ${selectedCharacter?.color || "#667eea"}40`,
              }
        }
        transition={{
          duration: 2,
          repeat: isSpeaking && connectionStatus === "connected" ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <motion.div className="wave-container">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="wave-bar"
              animate={
                isSpeaking && connectionStatus === "connected"
                  ? {
                      height: [20, 80, 20],
                      opacity: [0.3, 1, 0.3],
                    }
                  : {
                      height: 20,
                      opacity: 0.3,
                    }
              }
              transition={{
                duration: 1.2,
                repeat:
                  isSpeaking && connectionStatus === "connected" ? Infinity : 0,
                delay: i * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {isSpeaking && connectionStatus === "connected" && (
          <motion.div
            className="speaking-indicator"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <motion.p
              className="speaking-text"
              animate={{
                opacity: [1, 0.7, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            ></motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const VoiceBot = ({ selectedCharacter, onBackToSelection }) => {
  const params = new URLSearchParams(window.location.search);
  const RELAY_SERVER_URL = params.get("wss") || import.meta.env.VITE_WSS_URL;
  const [connectionStatus, setConnectionStatus] = useState("disconnected");
  const [isBotSpeaking, setIsBotSpeaking] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  if (!clientRef.current) {
    clientRef.current = new RealtimeClient({
      url: RELAY_SERVER_URL || undefined,
    });
  }
  if (!wavRecorderRef.current) {
    wavRecorderRef.current = new WavRecorder({ sampleRate: 24000 });
  }
  if (!wavStreamPlayerRef.current) {
    wavStreamPlayerRef.current = new WavStreamPlayer({ sampleRate: 24000 });
  }
  const isConnectedRef = useRef(false);
  const connectConversation = useCallback(async () => {
    if (isConnectedRef.current) return;
    isConnectedRef.current = true;
    setConnectionStatus("connecting");
    const client = clientRef.current;
    const wavRecorder = wavRecorderRef.current;
    const wavStreamPlayer = wavStreamPlayerRef.current;
    if (!client || !wavRecorder || !wavStreamPlayer) return;

    try {
      await wavRecorder.begin();

      await wavStreamPlayer.connect();

      await client.connect();

      setConnectionStatus("connected");

      client.on("error", (event) => {
        console.error(event);
        setConnectionStatus("disconnected");
      });

      client.on("disconnected", () => {
        setConnectionStatus("disconnected");
      });

      console.log("Setting voice to:", selectedCharacter.id);
      client.updateSession({
        voice: selectedCharacter.id,
        turn_detection: { type: "server_vad" },
      });

      console.log("Sending initial message for:", selectedCharacter.name);
      client.sendUserMessageContent([
        {
          type: `input_text`,
          text: `Hello! I'm ${selectedCharacter.name}. How can I help you today?`,
        },
      ]);

      if (wavRecorder.recording) {
        await wavRecorder.pause();
      }

      if (!wavRecorder.recording) {
        await wavRecorder.record((data) => {
          if (client.isConnected()) {
            try {
              console.log(
                "Sending audio data to bot, length:",
                data.mono.length
              );
              client.appendInputAudio(data.mono);
            } catch (error) {
              console.error("Error sending audio:", error);
            }
          }
        });
        setIsRecording(true);
      }
    } catch (error) {
      console.error("Connection error:", error);
      setConnectionStatus("disconnected");
    }
  }, [selectedCharacter]);

  useEffect(() => {
    const wavRecorder = wavRecorderRef.current;
    const client = clientRef.current;

    if (wavRecorder && client && connectionStatus === "connected") {
      // Only restart recording if it's not already recording properly
      if (!wavRecorder.recording) {
        setTimeout(async () => {
          if (!wavRecorder.recording && connectionStatus === "connected") {
            try {
              await wavRecorder.record((data) => {
                if (client.isConnected()) {
                  try {
                    client.appendInputAudio(data.mono);
                  } catch (error) {
                    console.error("Error sending audio:", error);
                  }
                }
              });
              setIsRecording(true);
            } catch (error) {
              console.error("Error restarting recording:", error);
            }
          }
        }, 100);
      }
    }
  }, [connectionStatus]);

  const endCall = () => {
    const client = clientRef.current;
    const wavRecorder = wavRecorderRef.current;
    const wavStreamPlayer = wavStreamPlayerRef.current;

    setConnectionStatus("disconnected");
    setIsRecording(false);
    setIsBotSpeaking(false);

    try {
      if (client && client.isConnected()) {
        client.disconnect();
      }
    } catch (error) {
      console.error("Error disconnecting client:", error);
    }

    try {
      if (wavRecorder && wavRecorder.recording) {
        wavRecorder.quit();
      }
    } catch (error) {
      console.error("Error stopping recorder:", error);
    }

    try {
      if (wavStreamPlayer) {
        wavStreamPlayer.disconnect();
      }
    } catch (error) {
      console.error("Error disconnecting player:", error);
    }

    isConnectedRef.current = false;

    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  const errorMessage = !RELAY_SERVER_URL
    ? 'Missing required "wss" parameter in URL'
    : (() => {
        try {
          new URL(RELAY_SERVER_URL);
          return null;
        } catch {
          return 'Invalid URL format for "wss" parameter';
        }
      })();

  useEffect(() => {
    if (!errorMessage) {
      connectConversation();
      const wavStreamPlayer = wavStreamPlayerRef.current;
      const client = clientRef.current;
      if (!client || !wavStreamPlayer) return;

      const characterInstructions = `You are ${
        selectedCharacter.name
      }, a helpful AI assistant with a ${selectedCharacter.description.toLowerCase()}. 
      Speak naturally and conversationally, taking your time to respond like a human would. 
      Keep responses engaging and helpful. You can help with questions, have casual conversations, or assist with tasks.
      Always respond with both text and voice, and speak at a natural, human-like pace.`;

      client.updateSession({ instructions: characterInstructions });

      client.on("error", (event) => console.error(event));
      client.on("conversation.interrupted", async () => {
        const trackSampleOffset = await wavStreamPlayer.interrupt();
        if (trackSampleOffset?.trackId) {
          const { trackId, offset } = trackSampleOffset;
          await client.cancelResponse(trackId, offset);
        }
      });
      client.on("conversation.updated", async ({ item, delta }) => {
        console.log("Conversation updated:", { item, delta });
        client.conversation.getItems();

        if (delta?.audio) {
          console.log("Audio received from bot");
          setIsBotSpeaking(true);
          if (client.isConnected()) {
            try {
              wavStreamPlayer.add16BitPCM(delta.audio, item.id);
            } catch (error) {
              console.error("Error playing audio:", error);
            }
          }
        }

        if (item.status === "completed") {
          console.log("Bot response completed");
          setIsBotSpeaking(false);
        }

        if (item.status === "completed" && item.formatted.audio?.length) {
          try {
            const wavFile = await WavRecorder.decode(
              item.formatted.audio,
              24000,
              24000
            );
            item.formatted.file = wavFile;
          } catch (error) {
            console.error("Error decoding audio:", error);
          }
        }
      });

      return () => {
        client.reset();
      };
    }
  }, [errorMessage, selectedCharacter]);

  if (errorMessage) {
    return (
      <div className="app-container">
        <motion.div
          className="error-container"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Bot size={64} className="error-icon" />
          <h2>Connection Error</h2>
          <p>{errorMessage}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <motion.div
        className="main-content"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="character-info"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="character-header">
            <div
              className="character-avatar"
              style={{ backgroundColor: selectedCharacter.color }}
            >
              <span className="emoji">{selectedCharacter.icon}</span>
            </div>
            <div className="character-details">
              <h2>{selectedCharacter.name}</h2>
              <p>{selectedCharacter.description}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="status-badge"
          animate={{
            backgroundColor:
              connectionStatus === "connected"
                ? "rgba(34, 197, 94, 0.1)"
                : connectionStatus === "connecting"
                ? "rgba(251, 191, 36, 0.1)"
                : "rgba(239, 68, 68, 0.1)",
            borderColor:
              connectionStatus === "connected"
                ? "rgba(34, 197, 94, 0.3)"
                : connectionStatus === "connecting"
                ? "rgba(251, 191, 36, 0.3)"
                : "rgba(239, 68, 68, 0.3)",
          }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            className="status-dot"
            animate={{
              backgroundColor:
                connectionStatus === "connected"
                  ? "#22c55e"
                  : connectionStatus === "connecting"
                  ? "#fbbf24"
                  : "#ef4444",
            }}
            transition={{ duration: 0.3 }}
          />
          <span className="status-text">
            {connectionStatus === "connected"
              ? "Connected"
              : connectionStatus === "connecting"
              ? "Connecting..."
              : "Disconnected"}
          </span>
        </motion.div>

        <VoiceAnimation
          isSpeaking={isBotSpeaking}
          connectionStatus={connectionStatus}
          selectedCharacter={selectedCharacter}
        />

        <motion.div
          className="call-controls"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="control-buttons">
            <button
              className="control-button end-call-button"
              onClick={endCall}
            >
              <Phone size={20} />
              <span>End Call</span>
            </button>
          </div>

          <div className="call-info">
            <div className="recording-indicator">
              <motion.div
                className="recording-dot"
                animate={isRecording ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                transition={{ duration: 1, repeat: isRecording ? Infinity : 0 }}
                style={{
                  backgroundColor: isRecording ? "#ef4444" : "#6b7280",
                }}
              />
              <span>{isRecording ? "Recording" : "Not Recording"}</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export function App() {
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const handleSelectCharacter = (character) => {
    setSelectedCharacter(character);
  };

  const handleBackToSelection = () => {
    setSelectedCharacter(null);
  };

  return (
    <div className="app-container">
      {!selectedCharacter ? (
        <CharacterSelection onSelectCharacter={handleSelectCharacter} />
      ) : (
        <VoiceBot
          selectedCharacter={selectedCharacter}
          onBackToSelection={handleBackToSelection}
        />
      )}
    </div>
  );
}

export default App;
