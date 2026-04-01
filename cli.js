#!/usr/bin/env node
const { WebSocket } = require('ws');
const readline = require('readline');

const url = process.argv[2] || 'ws://localhost:3000';
console.log(`Connecting to ${url}...`);

const ws = new WebSocket(url);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> ',
});

ws.on('open', () => {
  console.log('Connected. Type messages and press Enter. Ctrl+C to quit.\n');
  rl.prompt();
});

ws.on('message', (data) => {
  process.stdout.clearLine(0);
  process.stdout.cursorTo(0);
  console.log(data.toString());
  rl.prompt();
});

ws.on('close', () => {
  console.log('\nDisconnected.');
  process.exit(0);
});

ws.on('error', (err) => {
  console.error('Error:', err.message);
  process.exit(1);
});

rl.on('line', (line) => {
  const msg = line.trim();
  if (msg && ws.readyState === WebSocket.OPEN) {
    ws.send(msg);
  }
  rl.prompt();
});

rl.on('close', () => {
  ws.close();
  process.exit(0);
});
