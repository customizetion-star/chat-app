# Quick Start Guide

## 🚀 Development Setup (Local)

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation & Running

**Option 1: Run both backend and frontend together**
```bash
npm install -g concurrently
npm run dev
```

This will start both servers:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

**Option 2: Run separately**

Terminal 1 - Backend:
```bash
cd backend
npm install
npm start
```

Terminal 2 - Frontend:
```bash
cd frontend
npm install
npm start
```

## 📋 First Time Setup Steps

1. **Clone or download** this project

2. **Install dependencies**:
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

3. **Create .env file in backend folder**:
   ```bash
   cd backend
   cp .env.example .env
   ```

4. **Start development servers**:
   ```bash
   # From root directory
   npm run dev
   ```

5. **Open browser**: http://localhost:3000

6. **Create account and test**:
   - Sign up with username and email
   - Create a new room
   - Send messages
   - Try voice/video calls (if camera/mic are allowed)

## 🌐 Deploy to Render

See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) for complete instructions.

**Quick Summary**:
1. Push code to GitHub (customizetion-star/projectel)
2. Get GitHub personal access token
3. Create Web Service in Render for backend (root: `backend`)
4. Create Static Site in Render for frontend (root: `frontend`)
5. Update environment variables
6. Done! ✅

## 📁 Project Structure

```
projectel/
├── backend/              # Node.js/Express server
│   ├── server.js        # Main server file
│   ├── package.json     # Dependencies
│   └── .env.example     # Environment template
│
├── frontend/            # React application
│   ├── public/          # Static files
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── App.js       # Main app
│   │   └── index.css    # Styles
│   └── package.json     # Dependencies
│
├── README.md            # Full documentation
└── DEPLOYMENT_GUIDE.md  # Render deployment guide
```

## 🎯 Features Implemented

✅ User authentication (sign up/login)
✅ Create and join chat rooms
✅ Real-time messaging with Socket.IO
✅ Voice & video calls (WebRTC)
✅ Screen sharing
✅ Automatic room cleanup after 1 day inactivity
✅ Member list and status
✅ Responsive design

## 🔧 Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key-here
MONGODB_URI=mongodb://localhost:27017/chat-app
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000
```

## 🐛 Troubleshooting

### Port already in use
- Change PORT in backend .env
- Kill process: `lsof -ti:5000 | xargs kill -9` (Mac/Linux) or use Task Manager (Windows)

### Can't connect to backend
- Ensure backend server is running
- Check console for errors
- Verify CORS is enabled

### Video/Audio not working
- Allow browser permissions
- Check camera/microphone access
- Ensure HTTPS in production (Render provides this)

## 📚 Technologies Used

- **Backend**: Node.js, Express, Socket.IO, WebRTC
- **Frontend**: React, Socket.IO Client, Simple Peer
- **Real-time**: WebSocket (Socket.IO)
- **Authentication**: JWT
- **Styling**: CSS3

## 📖 Documentation

- [Full README](./README.md) - Complete documentation
- [Backend README](./backend/README.md) - Server details
- [Frontend README](./frontend/README.md) - Client details
- [Deployment Guide](./DEPLOYMENT_GUIDE.md) - Render deployment

## 💡 Next Steps

1. Test locally: Create rooms, send messages, try calls
2. Add your own features: Database, user profiles, etc.
3. Deploy to Render using [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
4. Share with friends!

## ❓ Need Help?

Check the troubleshooting section in [README.md](./README.md) or [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

---

**Happy coding! 🎉**

Made with ❤️ by customizetion-star
