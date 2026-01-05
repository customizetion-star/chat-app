require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const Message = require('./models/Message');
const Room = require('./models/Room');

const app = express();
const server = http.createServer(app);

// CORS configuration for production
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5000',
  process.env.FRONTEND_URL,
].filter(Boolean);

const io = socketIo(server, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

// Middleware
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));
app.use(express.json());

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chatapp')
  .then(() => console.log('MongoDB connected'))
  .catch((error) => console.log('MongoDB connection error:', error));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/rooms', require('./routes/rooms'));

// Socket.IO
const userSockets = {};

io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  socket.on('userLogin', (userId) => {
    userSockets[userId] = socket.id;
    console.log('User logged in:', userId);
  });

  socket.on('joinRoom', (data) => {
    const { roomId, userId } = data;
    socket.join(roomId);
    io.to(roomId).emit('userJoined', {
      message: `User joined the room`,
      userId,
    });
  });

  socket.on('sendMessage', async (data) => {
    try {
      const { content, roomId, userId } = data;

      const message = new Message({
        content,
        sender: userId,
        room: roomId,
      });

      await message.save();
      await message.populate('sender', 'username email');

      io.to(roomId).emit('receiveMessage', {
        _id: message._id,
        content: message.content,
        sender: message.sender,
        createdAt: message.createdAt,
      });
    } catch (error) {
      console.error('Error saving message:', error);
      socket.emit('error', { message: 'Failed to send message' });
    }
  });

  socket.on('leaveRoom', (data) => {
    const { roomId, userId } = data;
    socket.leave(roomId);
    io.to(roomId).emit('userLeft', {
      message: `User left the room`,
      userId,
    });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    Object.keys(userSockets).forEach((userId) => {
      if (userSockets[userId] === socket.id) {
        delete userSockets[userId];
      }
    });
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
