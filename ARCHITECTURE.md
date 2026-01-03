# Architecture & System Design

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        INTERNET / BROWSERS                       │
└────────────┬────────────────────────────────────────────────────┘
             │
    ┌────────┴────────┐
    │                 │
┌───▼───────┐    ┌───▼──────────┐
│ Frontend  │    │  Frontend    │
│ Browser 1 │    │  Browser 2   │
│ (React)   │    │  (React)     │
└───┬───────┘    └───┬──────────┘
    │                │
    │  HTTPS/WSS     │
    │                │
    └────────┬───────┘
             │
    ┌────────▼────────────────────────────┐
    │   RENDER.COM (Frontend)             │
    │  (Static Site - React Build)        │
    │  https://chat-app-frontend.onrender │
    └────────┬────────────────────────────┘
             │
    ┌────────▼────────────────────────────┐
    │        HTTP/REST API                │
    │        Socket.IO (WebSocket)        │
    └────────┬────────────────────────────┘
             │
             │
    ┌────────▼────────────────────────────┐
    │   RENDER.COM (Backend)              │
    │   (Node.js/Express + Socket.IO)     │
    │  https://chat-app-backend.onrender  │
    │                                     │
    │  ┌─────────────────────────────┐   │
    │  │ Core Services:              │   │
    │  │ • Authentication (JWT)      │   │
    │  │ • Room Management           │   │
    │  │ • Message Broadcasting      │   │
    │  │ • WebRTC Signaling          │   │
    │  │ • Auto Room Cleanup         │   │
    │  └─────────────────────────────┘   │
    │                                     │
    │  ┌─────────────────────────────┐   │
    │  │ Real-time Events (Socket.IO)│   │
    │  │ • Messages                  │   │
    │  │ • User Join/Leave           │   │
    │  │ • Call Signaling (offer/ans)│   │
    │  │ • Screen Share Events       │   │
    │  │ • ICE Candidates            │   │
    │  └─────────────────────────────┘   │
    └────────┬────────────────────────────┘
             │
    Optional │ (MongoDB Atlas)
             │
    ┌────────▼────────────────────┐
    │   MongoDB Atlas             │
    │   (For persistent data)     │
    │   • User Profiles           │
    │   • Room History            │
    │   • Message Archives        │
    └─────────────────────────────┘
```

## 📊 Data Flow

### Chat Message Flow
```
User A Types Message
        │
        ▼
React Frontend (App.js → ChatRoom.js)
        │
        ▼
Socket.IO Client emits 'send-message'
        │
        ▼
WebSocket Connection (WSS)
        │
        ▼
Backend Socket.IO Handler
        │
        ▼
Store in Room.messages[]
        │
        ▼
Broadcast 'receive-message' to all in room
        │
        ├─────► User A (confirm sent)
        ├─────► User B (receive)
        └─────► User C (receive)
        │
        ▼
Update React State in ChatRoom.js
        │
        ▼
Render updated UI
```

### WebRTC Call Flow
```
User A clicks "Call" on User B
        │
        ▼
Request camera/microphone permission
        │
        ▼
Create WebRTC Peer connection (SimplePeer)
        │
        ▼
Generate SDP Offer
        │
        ▼
Socket.IO emits 'initiate-call' to User B
        │
        ▼
Backend forwards to User B via Socket.IO
        │
        ▼
User B receives 'incoming-call' event
        │
        ▼
User B accepts call
        │
        ▼
Create WebRTC Peer with answer
        │
        ▼
Socket.IO emits 'answer-call' back to User A
        │
        ▼
Exchange ICE Candidates via Socket.IO
        │
        ▼
Direct P2P Connection Established
        │
        ▼
Video/Audio Stream Flows Directly (no server)
        │
        ▼
User clicks "Share Screen"
        │
        ▼
Replace video track with screen stream
        │
        ▼
Stream shared over existing P2P connection
```

## 🔄 Room Lifecycle

```
Room Created
    │
    ▼
Waiting for members (active)
    │
    ├─► User joins → Broadcast 'user-joined'
    │
    ├─► User sends message → Store & broadcast
    │
    ├─► User calls → Signaling via Socket.IO
    │
    ├─► User shares screen → Event to all
    │
    └─► Time passes (no activity for 24 hours)
            │
            ▼
        Cleanup Check runs (every 30 min)
            │
            ├─ If < 24h inactive → Keep room
            │
            └─ If > 24h inactive → DELETE ROOM
                    │
                    ▼
                Notify members
                    │
                    ▼
                Room destroyed
```

## 🔐 Authentication Flow

```
User enters username/email
        │
        ▼
Frontend sends user data
        │
        ▼
Backend stores in memory (socket.io)
        │
        ▼
Returns user ID
        │
        ▼
Frontend saves user session
        │
        ▼
User can join rooms
        │
        ▼
User logout → Cleanup connections
```

## 💾 Data Structures

### Room Object
```javascript
{
  id: "unique-room-id",
  name: "Room Name",
  password: null,
  members: [
    { userId: "socket-id", username: "john" },
    { userId: "socket-id", username: "jane" }
  ],
  messages: [
    {
      id: timestamp,
      username: "john",
      message: "Hello!",
      timestamp: Date
    }
  ],
  createdAt: timestamp,
  lastActivity: timestamp
}
```

### User Object
```javascript
{
  id: "socket-id",
  username: "john",
  email: "john@example.com"
}
```

## 🌐 Network Protocol

### HTTP/REST
```
GET /health          → Server health check
GET /api/rooms       → List all active rooms
```

### WebSocket (Socket.IO)

**Client → Server Events**:
- `user-auth` - Authenticate user
- `join-room` - Join/create room
- `send-message` - Send message
- `initiate-call` - Start call with SDP offer
- `answer-call` - Accept call with SDP answer
- `ice-candidate` - Send ICE candidate
- `screen-share-start` - Start screen sharing
- `screen-share-stop` - Stop screen sharing
- `reject-call` - Reject incoming call
- `end-call` - End active call

**Server → Client Events**:
- `auth-success` - Authentication successful
- `room-data` - Initial room data on join
- `user-joined` - Member joined room
- `user-left` - Member left room
- `receive-message` - New message in room
- `incoming-call` - Incoming call notification
- `call-answered` - Call was answered
- `call-rejected` - Call was rejected
- `call-ended` - Call was ended
- `ice-candidate` - ICE candidate received
- `screen-share-started` - User started sharing
- `screen-share-stopped` - User stopped sharing
- `room-deleted` - Room deleted due to inactivity

### WebRTC (P2P)
```
UDP-based media streams (audio/video/screen)
• Lower latency than TCP
• Direct connection between browsers
• Encrypted by default (SRTP/DTLS)
```

## 📈 Scalability Considerations

### Current Architecture (Single Server)
- ✅ Good for: Development, small deployments (< 100 users)
- ⚠️ Limits: Single point of failure, memory usage

### Future Improvements
- 🚀 Redis for session storage
- 🚀 Database (MongoDB) for persistence
- 🚀 Load balancing (multiple server instances)
- 🚀 TURN servers for WebRTC (NAT traversal)
- 🚀 Message queue (RabbitMQ) for scaling

## 🔧 Deployment Stack (Render)

```
┌─────────────────────────────────────────┐
│         Render Infrastructure           │
├─────────────────────────────────────────┤
│                                         │
│  Frontend (Static)                      │
│  ├─ CDN Global Edge Network            │
│  ├─ Automatic HTTPS                    │
│  └─ Auto-scaling                       │
│                                         │
│  Backend (Web Service)                  │
│  ├─ Node.js Runtime                    │
│  ├─ Automatic HTTPS/WSS                │
│  ├─ Auto-scaling                       │
│  └─ Environment Variables              │
│                                         │
│  Optional: MongoDB Atlas               │
│  ├─ Cloud Database                     │
│  ├─ 500MB Free Tier                    │
│  └─ Automatic Backups                  │
│                                         │
└─────────────────────────────────────────┘
```

## 🎯 Key Design Decisions

1. **Socket.IO over HTTP**: Real-time bidirectional communication
2. **WebRTC P2P**: Direct media streams (no server relay)
3. **In-Memory Storage**: Fast, suitable for session data
4. **Auto Room Cleanup**: Prevent database bloat
5. **Stateless Backend**: Easy horizontal scaling later
6. **JWT for Auth**: Stateless authentication
7. **CORS Enabled**: Cross-origin requests from frontend

## 📝 Performance Characteristics

| Metric | Value | Notes |
|--------|-------|-------|
| WebSocket Latency | <100ms | Same server |
| Message Broadcast | <200ms | All room members |
| Room Lookup | O(1) | Hash map |
| Cleanup Check | Every 30min | Runs in background |
| Max Rooms* | 1000+ | In 1GB memory |
| Max Users/Room* | 50-100 | Before WebRTC limits |
| Video Quality* | 720p-1080p | Browser dependent |

*Rough estimates; actual values depend on hardware and network conditions

---

This architecture is designed to be simple yet functional, with clear paths for scaling when needed!
