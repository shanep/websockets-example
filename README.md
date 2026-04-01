# websockets-example

A minimal WebSocket demo with a browser frontend and a CLI client.

## Setup

```bash
npm install
```

## Running

Start the server:

```bash
npm start
```

The server listens on port 3000 for both HTTP and WebSocket connections.

## Frontend

Open [http://localhost:3000](http://localhost:3000) in a browser. Type a message and click **Send**. Messages are broadcast to all connected clients.

## CLI Client

Connect from the terminal:

```bash
node cli.js
```

To connect to a different host/port:

```bash
node cli.js ws://localhost:3000
```

Type messages and press Enter to send. Press `Ctrl+C` to disconnect.

## How it works

- The server upgrades HTTP connections to WebSocket connections.
- Each message sent by a client is echoed back to the sender and broadcast to all other connected clients.
- The browser frontend and CLI client are interoperable — messages sent from one appear in the other.
