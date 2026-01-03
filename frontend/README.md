# Chat App - Frontend

Frontend React application for the real-time chat app with rooms, video/voice calls, and screen sharing.

## Quick Start

```bash
npm install
npm start
```

## Environment Setup

Create `.env` file in frontend root:
```
REACT_APP_API_URL=http://localhost:5000
```

For production (Render):
```
REACT_APP_API_URL=https://your-backend-url.onrender.com
```

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Deployment on Render

1. Connect your GitHub repository to Render
2. Set root directory to `frontend`
3. Build command: `npm install && npm run build`
4. Publish directory: `build`
5. Add environment variable: `REACT_APP_API_URL` with your backend URL

## Features

- User login and sign up
- Join/create chat rooms
- Real-time messaging
- Video and voice calls (WebRTC)
- Screen sharing
- Member list
- Responsive design
