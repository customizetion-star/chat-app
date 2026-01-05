# Chat App with Rooms and User Authentication

A real-time chat application built with React, Node.js/Express, MongoDB, and Socket.IO.

## Features

✅ User Registration and Login
✅ Create and Join Chat Rooms
✅ Real-time Messaging with WebSocket
✅ User-friendly Interface
✅ JWT-based Authentication

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Socket.IO** - Real-time communication
- **JWT** - Authentication
- **Bcrypt** - Password hashing

### Frontend
- **React** - UI framework
- **Socket.IO Client** - Real-time client
- **Axios** - HTTP client

## Project Structure

```
projectel/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Room.js
│   │   └── Message.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── rooms.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── RoomList.js
    │   │   └── ChatRoom.js
    │   ├── styles/
    │   │   ├── Auth.css
    │   │   ├── RoomList.css
    │   │   └── ChatRoom.css
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   └── index.css
    ├── public/
    │   └── index.html
    └── package.json
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Update `.env` with your configuration:**
   ```
   MONGODB_URI=mongodb://localhost:27017/chatapp
   JWT_SECRET=your_secure_jwt_secret_here
   PORT=5000
   NODE_ENV=development
   ```

5. **Start the backend server:**
   ```bash
   npm start
   ```
   For development with auto-reload:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

The frontend will open at `http://localhost:3000`

## Usage

1. **Register/Sign Up:** Create a new account with username, email, and password
2. **Login:** Sign in with your email and password
3. **Create Rooms:** Enter room name and description, then click "Create Room"
4. **Join Rooms:** Click "Join Room" to enter a chat room
5. **Send Messages:** Type your message and press send to chat in real-time

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

### Rooms
- `POST /api/rooms` - Create a new room
- `GET /api/rooms` - Get all rooms
- `GET /api/rooms/:roomId` - Get room details
- `POST /api/rooms/:roomId/join` - Join a room
- `GET /api/rooms/:roomId/messages` - Get room messages

## WebSocket Events

### Client → Server
- `userLogin` - User logs in
- `joinRoom` - User joins a room
- `sendMessage` - User sends a message
- `leaveRoom` - User leaves a room

### Server → Client
- `receiveMessage` - New message received
- `userJoined` - User joined the room
- `userLeft` - User left the room

## Environment Variables

Backend `.env` file should contain:
```
MONGODB_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret_key>
PORT=5000
NODE_ENV=development
```

## Notes

- Ensure MongoDB is running before starting the backend
- Frontend proxy is set to `http://localhost:5000` in package.json
- JWT tokens are stored in localStorage on the client
- Socket.IO connection is automatically established when user logs in

## Future Enhancements

- Private messaging between users
- Room permissions and roles
- Message search functionality
- User profiles and avatars
- Notifications
- Message reactions and emojis
- File sharing

## License

MIT
