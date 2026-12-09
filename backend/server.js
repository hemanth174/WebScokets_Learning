import dotenv from 'dotenv';
import { WebSocketServer } from 'ws';

dotenv.config();
// Start WebSocket server on port 8080
const wss = new WebSocketServer({ port: process.env.PORT || 8080 });
console.log('WebSocket server running on ws://localhost:8080');

wss.on('connection', (ws) => {
  console.log('New client connected!');
  ws.send('Welcome! You are connected to your local server.js');

  // When this client sends a message
  ws.on('message', (data) => {
    const text = data.toString();
    console.log('Received:', text);

    // Send the message back to all connected clients
    wss.clients.forEach((client) => {
      if (client.readyState === 1) { // 1 means OPEN
        client.send(`Server says: ${text}`);
      }
    });
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});
