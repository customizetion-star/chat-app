# Chat App - Backend

Node.js/Express backend for the real-time chat application with Socket.IO, WebRTC support, and automatic room cleanup.

## Quick Start

```bash
npm install
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

## Environment Setup

Create `.env` file in backend root:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chat-app
JWT_SECRET=your-secret-key-here-change-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## Features

- Real-time messaging with Socket.IO
- WebRTC for video/voice/screen sharing
- User authentication with JWT
- Chat rooms with auto-cleanup after 1 day inactivity
- Member management
- Message persistence within room session

## API Endpoints

- `GET /health` - Health check
- `GET /api/rooms` - Get all active rooms

## Socket.IO Events

### Client to Server
- `user-auth` - Authenticate user
- `join-room` - Join or create a room
- `send-message` - Send message to room
- `initiate-call` - Start a call with user
- `answer-call` - Answer incoming call
- `ice-candidate` - Send ICE candidate
- `screen-share-start` - Start screen sharing
- `screen-share-stop` - Stop screen sharing

### Server to Client
- `auth-success` - User authenticated
- `user-joined` - User joined room
- `user-left` - User left room
- `receive-message` - Receive message
- `incoming-call` - Incoming call notification
- `call-answered` - Call answered
- `call-rejected` - Call rejected
- `call-ended` - Call ended
- `ice-candidate` - ICE candidate received
- `screen-share-started` - User started sharing screen
- `screen-share-stopped` - User stopped sharing screen
- `room-deleted` - Room deleted due to inactivity

## Deployment on Render

1. Push code to GitHub
2. Create new Web Service on Render
3. Connect GitHub repository
4. Set root directory to `backend`
5. Build command: `npm install`
6. Start command: `node server.js`
7. Add environment variables:
   - `PORT`: 5000
   - `MONGODB_URI`: Your MongoDB URL
   - `JWT_SECRET`: Strong secret key
   - `NODE_ENV`: production
   - `FRONTEND_URL`: Your Render frontend URL

## Room Cleanup

Rooms are automatically cleaned up after 1 day (24 hours) of inactivity. The cleanup runs every 30 minutes.

## Technologies

- Express.js
- Socket.IO
- WebRTC (via Simple Peer on frontend)
- JWT for authentication
- Node.js
