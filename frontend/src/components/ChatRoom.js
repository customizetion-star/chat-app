import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import axios from 'axios';
import API_BASE_URL from '../config';
import '../styles/ChatRoom.css';

const ChatRoom = ({ roomId, currentUser, onBack }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [roomInfo, setRoomInfo] = useState(null);
  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!roomId) return;

    // Fetch room info and messages
    fetchRoomData();

    // Initialize Socket.IO connection
    socketRef.current = io(API_BASE_URL, {
      auth: {
        token: localStorage.getItem('token'),
      },
    });

    socketRef.current.emit('userLogin', currentUser.id);
    socketRef.current.emit('joinRoom', { roomId, userId: currentUser.id });

    socketRef.current.on('receiveMessage', (message) => {
      setMessages((prev) => [...prev, message]);
      scrollToBottom();
    });

    socketRef.current.on('userJoined', (data) => {
      console.log(data.message, data.userId);
    });

    socketRef.current.on('userLeft', (data) => {
      console.log(data.message, data.userId);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.emit('leaveRoom', { roomId, userId: currentUser.id });
        socketRef.current.disconnect();
      }
    };
  }, [roomId, currentUser]);

  const fetchRoomData = async () => {
    try {
      const token = localStorage.getItem('token');
      const roomResponse = await axios.get(`${API_BASE_URL}/api/rooms/${roomId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRoomInfo(roomResponse.data);

      const messagesResponse = await axios.get(
        `${API_BASE_URL}/api/rooms/${roomId}/messages`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setMessages(messagesResponse.data);
      scrollToBottom();
    } catch (err) {
      console.error('Error fetching room data:', err);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (!newMessage.trim()) return;

    socketRef.current.emit('sendMessage', {
      content: newMessage,
      roomId,
      userId: currentUser.id,
    });

    setNewMessage('');
  };

  return (
    <div className="chat-room-container">
      <div className="chat-header">
        <button onClick={onBack} className="back-button">
          ← Back
        </button>
        <h2>{roomInfo?.name}</h2>
        <div className="room-members">
          {roomInfo?.members?.length || 0} members
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <p className="no-messages">No messages yet. Start the conversation!</p>
        ) : (
          messages.map((message, index) => (
            <div
              key={index}
              className={`message ${
                message.sender._id === currentUser.id ? 'own-message' : ''
              }`}
            >
              <div className="message-sender">
                {message.sender.username}
              </div>
              <div className="message-content">{message.content}</div>
              <div className="message-time">
                {new Date(message.createdAt).toLocaleTimeString()}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="message-form">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="message-input"
        />
        <button type="submit" className="send-button">
          Send
        </button>
      </form>
    </div>
  );
};

export default ChatRoom;
