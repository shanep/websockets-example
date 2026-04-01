const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const PORT = 3000;

const httpServer = http.createServer((req, res) => {
  const filePath = path.join(__dirname, 'public', 'index.html');
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(data);
  });
});

const wss = new WebSocketServer({ server: httpServer });
const clients = new Set();

wss.on('connection', (ws, req) => {
  const id = req.socket.remoteAddress + ':' + req.socket.remotePort;
  clients.add(ws);
  console.log(`[+] Client connected: ${id} (total: ${clients.size})`);

  ws.on('message', (raw) => {
    const msg = raw.toString();
    console.log(`[msg] ${id}: ${msg}`);
    // Broadcast to all other clients
    for (const client of clients) {
      if (client !== ws && client.readyState === 1) {
        client.send(`${id}: ${msg}`);
      }
    }
    // Echo back to sender
    ws.send(`you: ${msg}`);
  });

  ws.on('close', () => {
    clients.delete(ws);
    console.log(`[-] Client disconnected: ${id} (total: ${clients.size})`);
  });

  ws.send('Connected to WebSocket server');
});

httpServer.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`WebSocket endpoint: ws://localhost:${PORT}`);
});
