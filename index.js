import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors'; 

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST'],
}));

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

io.on('connection', (socket) => {
  console.log(`${socket.id} connected`);

  socket.on('chat message', (message) => {
    console.log(`${socket.id}: ${message}`);
    io.emit('chat message', message);
  });

  socket.on('disconnect', () => {
    console.log(`${socket.id} disconnected`);
  });
});

server.listen(3000, () => {
  console.log('Server listening on port 3000');
});
