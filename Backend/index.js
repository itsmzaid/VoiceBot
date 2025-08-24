import { WebSocketServer } from "ws";
import { RealtimeClient } from "@openai/realtime-api-beta";
import dotenv from "dotenv";

dotenv.config();

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const PORT = Number(process.env.WS_PORT) || 8080;

if (!OPENAI_API_KEY) {
  console.error(`Environment variable "OPENAI_API_KEY" is required.`);
  process.exit(1);
}

export const startWebsocketServer = () => {
  const wss = new WebSocketServer({ port: PORT });
  console.log(`[WS] Server is running on wss://localhost:${PORT}`);

  wss.on("connection", async (ws, req) => {
    if (!req.url) {
      console.log("Missing URL, closing connection.");
      ws.close();
      return;
    }
    console.log("req.headers.host  ", req.headers.host);

    const url = new URL(req.url, `https://${req.headers.host}`);
    console.log("req.headers.host  ", req.headers.host);

    if (url.pathname !== "/") {
      console.log(`Invalid path: ${url.pathname}`);
      ws.close();
      return;
    }

    const client = new RealtimeClient({ apiKey: OPENAI_API_KEY });

    client.realtime.on("server.*", (event) => {
      console.log(`[RESPONSE] OpenAI → Client (${event.type})`);
      if (event.type === "server.audio") {
        console.log("[AUDIO] Assistant is sending audio back.");
      } else if (event.type === "server.message_delta") {
        console.log("[TEXT] Assistant is sending text response.");
      }
      ws.send(JSON.stringify(event));
    });

    client.realtime.on("close", () => {
      console.log("OpenAI disconnected, closing browser WebSocket.");
      ws.close();
    });

    const messageQueue = [];

    const forwardToOpenAI = (data) => {
      try {
        const event = JSON.parse(data);
        console.log(`[CLIENT] Browser → OpenAI (${event.type})`);

        if (event.type === "audio.user") {
          console.log("[AUDIO] Voice input received from browser.");
        }

        client.realtime.send(event.type, event);
      } catch (err) {
        console.error("Failed to parse message:", err.message);
      }
    };

    ws.on("message", (data) => {
      if (!client.isConnected()) {
        messageQueue.push(data);
      } else {
        forwardToOpenAI(data);
      }
    });

    ws.on("close", () => {
      console.log("Browser disconnected.");
      client.disconnect();
    });

    try {
      console.log("Connecting to OpenAI...");
      await client.connect();
      console.log("Connected to OpenAI!");
    } catch (err) {
      console.error("OpenAI connection failed:", err.message);
      ws.close();
    }

    while (messageQueue.length > 0) {
      forwardToOpenAI(messageQueue.shift());
    }
  });
};

startWebsocketServer();
