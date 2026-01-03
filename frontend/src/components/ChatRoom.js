import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import SimplePeer from 'simple-peer';

const SOCKET_URL = 'http://localhost:5000';

function ChatRoom({ user, room, onLeaveRoom }) {
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState('');
  const [members, setMembers] = useState([]);
  const [inCall, setInCall] = useState(false);
  const [screenSharing, setScreenSharing] = useState(false);
  const [peers, setPeers] = useState({});

  const localVideoRef = useRef();
  const screenVideoRef = useRef();
  const peersRef = useRef({});

  useEffect(() => {
    const newSocket = io(SOCKET_URL);

    newSocket.emit('user-auth', {
      username: user.username,
      email: user.email
    });

    newSocket.emit('join-room', {
      roomId: room.id || Date.now(),
      roomName: room.name || 'New Room',
      username: user.username
    });

    newSocket.on('receive-message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    newSocket.on('user-joined', (data) => {
      setMembers(data.members);
    });

    newSocket.on('user-left', (data) => {
      setMembers(data.members);
    });

    newSocket.on('incoming-call', async (data) => {
      const { callerId, offer } = data;
      const answer = await createAnswer(offer);
      newSocket.emit('answer-call', { callerId, answer });
    });

    newSocket.on('call-answered', async (data) => {
      const { answererId, answer } = data;
      if (peersRef.current[answererId]) {
        peersRef.current[answererId].signal(answer);
      }
    });

    newSocket.on('ice-candidate', (data) => {
      const { senderId, candidate } = data;
      if (peersRef.current[senderId]) {
        peersRef.current[senderId].addIceCandidate(candidate);
      }
    });

    newSocket.on('screen-share-started', (data) => {
      console.log(`${data.username} started sharing screen`);
    });

    newSocket.on('screen-share-stopped', (data) => {
      console.log(`User stopped sharing screen`);
    });

    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, [user, room]);

  const startCall = async (targetUserId) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true
      });

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      const peer = new SimplePeer({
        initiator: true,
        trickle: true,
        stream
      });

      peer.on('signal', (data) => {
        if (data.type === 'offer') {
          socket.emit('initiate-call', {
            roomId: room.id,
            targetUserId,
            offer: data
          });
        } else if (data.type === 'candidate') {
          socket.emit('ice-candidate', {
            targetUserId,
            candidate: data
          });
        }
      });

      peer.on('connect', () => {
        setInCall(true);
      });

      peersRef.current[targetUserId] = peer;
      setPeers(prev => ({ ...prev, [targetUserId]: peer }));
    } catch (error) {
      console.error('Error starting call:', error);
    }
  };

  const createAnswer = async (offer) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: true
      });

      if (localVideoRef.current) {
        localVideoRef.current.srcObject = stream;
      }

      const peer = new SimplePeer({
        initiator: false,
        trickle: true,
        stream
      });

      peer.signal(offer);

      return new Promise((resolve) => {
        peer.on('signal', (data) => {
          if (data.type === 'answer') {
            resolve(data);
          } else if (data.type === 'candidate') {
            socket.emit('ice-candidate', {
              targetUserId: offer.from,
              candidate: data
            });
          }
        });
      });
    } catch (error) {
      console.error('Error creating answer:', error);
    }
  };

  const startScreenShare = async () => {
    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: 'always' }
      });

      if (screenVideoRef.current) {
        screenVideoRef.current.srcObject = screenStream;
      }

      setScreenSharing(true);
      socket.emit('screen-share-start', { roomId: room.id });

      screenStream.getTracks()[0].onended = () => {
        setScreenSharing(false);
        socket.emit('screen-share-stop', { roomId: room.id });
      };
    } catch (error) {
      console.error('Error sharing screen:', error);
    }
  };

  const sendMessage = () => {
    if (messageInput.trim() && socket) {
      socket.emit('send-message', {
        roomId: room.id,
        message: messageInput,
        username: user.username
      });
      setMessageInput('');
    }
  };

  return (
    <div className="chat-room">
      <div className="room-header">
        <h2>{room.name || 'Chat Room'}</h2>
        <button onClick={onLeaveRoom} className="leave-btn">Leave Room</button>
      </div>

      <div className="room-content">
        <div className="members-panel">
          <h3>Members ({members.length})</h3>
          <ul>
            {members.map(member => (
              <li key={member.userId}>
                {member.username}
                <button onClick={() => startCall(member.userId)} className="call-btn">
                  Call
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="messages-panel">
          <div className="messages">
            {messages.map(msg => (
              <div key={msg.id} className="message">
                <strong>{msg.username}:</strong> {msg.message}
              </div>
            ))}
          </div>
          <div className="message-input">
            <input
              type="text"
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type a message..."
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>

        <div className="media-panel">
          {inCall && (
            <div className="video-container">
              <video
                ref={localVideoRef}
                autoPlay
                muted
                className="video-stream"
              />
            </div>
          )}
          {screenSharing && (
            <div className="screen-container">
              <video
                ref={screenVideoRef}
                autoPlay
                className="screen-stream"
              />
            </div>
          )}
          <div className="control-buttons">
            <button onClick={startScreenShare} className="control-btn">
              {screenSharing ? 'Stop Sharing' : 'Share Screen'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatRoom;
