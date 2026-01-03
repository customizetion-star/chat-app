const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Store active rooms and users
const rooms = new Map();
const users = new Map();

// Cleanup inactive rooms every 30 minutes
setInterval(() => {
  const now = Date.now();
  const ONE_DAY = 24 * 60 * 60 * 1000;

  for (const [roomId, room] of rooms.entries()) {
    if (now - room.lastActivity > ONE_DAY) {
      rooms.delete(roomId);
      io.to(roomId).emit('room-deleted', { message: 'Room was deleted due to inactivity' });
    }
  }
}, 30 * 60 * 1000);

// Socket.IO Connection Events
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // User authentication event
  socket.on('user-auth', (userData) => {
    users.set(socket.id, {
      id: socket.id,
      username: userData.username,
      email: userData.email
    });
    socket.emit('auth-success', { userId: socket.id });
  });

  // Create or join room
  socket.on('join-room', (roomData) => {
    const { roomId, username, password } = roomData;
    
    if (!rooms.has(roomId)) {
      rooms.set(roomId, {
        id: roomId,
        name: roomData.roomName || `Room-${roomId}`,
        password: password || null,
        members: [],
        messages: [],
        createdAt: Date.now(),
        lastActivity: Date.now()
      });
    }

    const room = rooms.get(roomId);
    room.members.push({ userId: socket.id, username });
    room.lastActivity = Date.now();

    socket.join(roomId);
    io.to(roomId).emit('user-joined', {
      userId: socket.id,
      username,
      members: room.members
    });

    socket.emit('room-data', {
      roomId,
      roomName: room.name,
      members: room.members,
      messages: room.messages
    });
  });

  // Send message
  socket.on('send-message', (data) => {
    const { roomId, message, username } = data;
    const room = rooms.get(roomId);

    if (room) {
      const msgObj = {
        id: Date.now(),
        username,
        message,
        timestamp: new Date()
      };
      room.messages.push(msgObj);
      room.lastActivity = Date.now();
      io.to(roomId).emit('receive-message', msgObj);
    }
  });

  // WebRTC - Initiate call
  socket.on('initiate-call', (data) => {
    const { roomId, targetUserId, offer } = data;
    io.to(targetUserId).emit('incoming-call', {
      callerId: socket.id,
      callerName: users.get(socket.id)?.username,
      offer,
      roomId
    });
  });

  // WebRTC - Answer call
  socket.on('answer-call', (data) => {
    const { callerId, answer } = data;
    io.to(callerId).emit('call-answered', {
      answererId: socket.id,
      answer
    });
  });

  // WebRTC - ICE Candidates
  socket.on('ice-candidate', (data) => {
    const { targetUserId, candidate } = data;
    io.to(targetUserId).emit('ice-candidate', {
      senderId: socket.id,
      candidate
    });
  });

  // Screen share started
  socket.on('screen-share-start', (data) => {
    const { roomId } = data;
    io.to(roomId).emit('screen-share-started', {
      userId: socket.id,
      username: users.get(socket.id)?.username
    });
  });

  // Screen share stopped
  socket.on('screen-share-stop', (data) => {
    const { roomId } = data;
    io.to(roomId).emit('screen-share-stopped', {
      userId: socket.id
    });
  });

  // Disconnect
  socket.on('disconnect', () => {
    for (const [roomId, room] of rooms.entries()) {
      const memberIndex = room.members.findIndex(m => m.userId === socket.id);
      if (memberIndex > -1) {
        room.members.splice(memberIndex, 1);
        io.to(roomId).emit('user-left', {
          userId: socket.id,
          members: room.members
        });
        room.lastActivity = Date.now();
      }
    }
    users.delete(socket.id);
    console.log(`User disconnected: ${socket.id}`);
  });

  // Reject call
  socket.on('reject-call', (data) => {
    io.to(data.callerId).emit('call-rejected', {
      userId: socket.id
    });
  });

  // End call
  socket.on('end-call', (data) => {
    io.to(data.targetUserId).emit('call-ended', {
      userId: socket.id
    });
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Get all rooms
app.get('/api/rooms', (req, res) => {
  const roomsList = Array.from(rooms.values()).map(room => ({
    id: room.id,
    name: room.name,
    memberCount: room.members.length,
    createdAt: room.createdAt
  }));
  res.json(roomsList);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
