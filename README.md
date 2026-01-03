# Chat Room Application

A real-time chat application with rooms, user authentication, voice/video calls, and screen sharing built with Node.js, Express, Socket.IO, React, and WebRTC.

## Features

- **User Authentication**: Sign up and login functionality
- **Chat Rooms**: Create and join multiple chat rooms
- **Real-time Messaging**: Send and receive messages instantly
- **Voice & Video Calls**: Make 1-on-1 or group calls using WebRTC
- **Screen Sharing**: Share your screen during calls
- **Auto Room Cleanup**: Rooms are automatically deleted after 1 day of inactivity
- **Member Management**: See who's in the room and their status

## Project Structure

```
projectel/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js
    │   ├── index.js
    │   ├── index.css
    │   └── components/
    │       ├── Login.js
    │       ├── ChatRoom.js
    │       └── RoomsList.js
    └── package.json
```

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chat-app
JWT_SECRET=your-secret-key-here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

5. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Usage

1. **Login/Sign Up**: Create an account or login with your credentials
2. **Join a Room**: Select an existing room or create a new one
3. **Chat**: Send messages to all members in the room
4. **Make a Call**: Click the "Call" button next to a member's name
5. **Share Screen**: During a call, use the "Share Screen" button to share your screen
6. **Leave Room**: Click "Leave Room" to exit

## Deployment to Render

### Prerequisites
- GitHub account with the repository (github username: customizetion-star)
- GitHub personal access token

### Getting Your GitHub Token

1. Go to [GitHub Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
2. Click "Generate new token"
3. Select scopes:
   - `repo` (full control of private repositories)
   - `read:user` (read user profile data)
4. Click "Generate token"
5. **Copy and save the token** (you won't be able to see it again)

### Deploy Backend to Render

1. Push your code to GitHub:
```bash
git push origin main
```

2. Go to [render.com](https://render.com)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Select the repository: `customizetion-star/projectel`
6. Configure the service:
   - **Name**: `chat-app-backend`
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment**: Select "Node"
7. Add environment variables:
   - `PORT`: `5000`
   - `MONGODB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Your secret key
   - `NODE_ENV`: `production`
   - `FRONTEND_URL`: Your Render frontend URL (add this later)
8. Click "Create Web Service"

### Deploy Frontend to Render

1. Go to [render.com](https://render.com)
2. Click "New +" → "Static Site"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: `chat-app-frontend`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
5. Click "Create Static Site"

### Update Environment Variables

After deployment:
1. Go to backend service settings
2. Update `FRONTEND_URL` with your Render frontend URL
3. Redeploy the backend

## Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chat-app
JWT_SECRET=your-secret-key-here-change-in-production
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (Create .env in frontend root)
```
REACT_APP_API_URL=http://localhost:5000
```

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Socket.IO** - Real-time bidirectional communication
- **WebRTC** - Peer-to-peer video/audio/screen sharing
- **JWT** - User authentication
- **MongoDB** - Database (optional)

### Frontend
- **React** - UI library
- **Socket.IO Client** - Real-time client communication
- **Simple Peer** - WebRTC wrapper
- **CSS3** - Styling

## Features in Detail

### Real-time Chat
- Send and receive messages instantly
- See who's typing (can be added)
- Message persistence within session

### Voice & Video Calls
- 1-on-1 calls between users
- Group call capability
- High-quality audio and video

### Screen Sharing
- Share your entire screen or specific application
- Real-time screen synchronization
- Stop sharing anytime

### Room Management
- Auto-cleanup after 1 day of inactivity
- Member list with status
- Room creation and joining

## Troubleshooting

### Can't connect to backend
- Ensure backend is running on port 5000
- Check CORS settings in backend
- Verify `FRONTEND_URL` in `.env`

### Video/Audio not working
- Allow browser permissions for camera/microphone
- Check if WebRTC is supported in your browser
- Verify network connection

### Screen sharing not working
- Screen sharing requires HTTPS in production
- Use Chrome, Firefox, Edge, or Safari
- Grant screen sharing permissions when prompted

## Contributing
Feel free to fork and create pull requests for any improvements.

## License
ISC

## Author
customizetion-star
