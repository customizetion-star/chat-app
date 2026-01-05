import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import RoomList from './components/RoomList';
import ChatRoom from './components/ChatRoom';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login'); // login, register, rooms, chat
  const [selectedRoomId, setSelectedRoomId] = useState(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setCurrentUser(JSON.parse(user));
      setCurrentPage('rooms');
    }
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setCurrentPage('rooms');
  };

  const handleRegisterSuccess = (user) => {
    setCurrentUser(user);
    setCurrentPage('rooms');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setCurrentUser(null);
    setCurrentPage('login');
    setSelectedRoomId(null);
  };

  const handleSelectRoom = (roomId) => {
    setSelectedRoomId(roomId);
    setCurrentPage('chat');
  };

  const handleBackFromChat = () => {
    setSelectedRoomId(null);
    setCurrentPage('rooms');
  };

  return (
    <div className="app-container">
      {currentUser && (
        <header className="app-header">
          <h1>Chat App</h1>
          <div className="header-right">
            <span>Welcome, {currentUser.username}!</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </header>
      )}

      <main className="app-main">
        {!currentUser && currentPage === 'login' && (
          <>
            <Login onSuccess={handleLoginSuccess} />
            <div className="switch-auth">
              <p>Don't have an account?</p>
              <button onClick={() => setCurrentPage('register')}>
                Sign Up
              </button>
            </div>
          </>
        )}

        {!currentUser && currentPage === 'register' && (
          <>
            <Register onSuccess={handleRegisterSuccess} />
            <div className="switch-auth">
              <p>Already have an account?</p>
              <button onClick={() => setCurrentPage('login')}>Login</button>
            </div>
          </>
        )}

        {currentUser && currentPage === 'rooms' && (
          <RoomList onSelectRoom={handleSelectRoom} currentUserId={currentUser.id} />
        )}

        {currentUser && currentPage === 'chat' && (
          <ChatRoom
            roomId={selectedRoomId}
            currentUser={currentUser}
            onBack={handleBackFromChat}
          />
        )}
      </main>
    </div>
  );
}

export default App;
