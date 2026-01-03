import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import ChatRoom from './components/ChatRoom';
import RoomsList from './components/RoomsList';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRoom, setCurrentRoom] = useState(null);
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    // Fetch available rooms
    fetch('http://localhost:5000/api/rooms')
      .then(res => res.json())
      .then(data => setRooms(data))
      .catch(err => console.error(err));
  }, []);

  if (!currentUser) {
    return <Login onLogin={setCurrentUser} />;
  }

  if (currentRoom) {
    return (
      <ChatRoom
        user={currentUser}
        room={currentRoom}
        onLeaveRoom={() => setCurrentRoom(null)}
      />
    );
  }

  return (
    <RoomsList
      user={currentUser}
      rooms={rooms}
      onSelectRoom={setCurrentRoom}
      onLogout={() => setCurrentUser(null)}
    />
  );
}

export default App;
