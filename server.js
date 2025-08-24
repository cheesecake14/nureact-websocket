// server.js
const WebSocket = require("ws");

// Use the PORT Render gives us
const port = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port });

wss.on("connection", (ws) => {
  console.log("Client connected ✅");

  ws.on("message", (message) => {
    console.log("Received:", message.toString());
    // Broadcast message to all clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    });
  });

  ws.on("close", () => console.log("Client disconnected ❌"));
});

console.log(`WebSocket server running on port ${port}`);
