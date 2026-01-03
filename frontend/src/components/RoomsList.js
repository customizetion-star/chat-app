import React, { useState } from 'react';

function RoomsList({ user, rooms, onSelectRoom, onLogout }) {
  const [newRoomName, setNewRoomName] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const createRoom = () => {
    if (newRoomName.trim()) {
      const room = {
        id: Date.now(),
        name: newRoomName,
        memberCount: 1,
        createdAt: new Date()
      };
      onSelectRoom(room);
      setNewRoomName('');
      setShowCreateForm(false);
    }
  };

  return (
    <div className="rooms-list-container">
      <div className="rooms-header">
        <h1>Chat Rooms</h1>
        <div className="user-info">
          <span>Welcome, {user.username}</span>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </div>

      <div className="rooms-content">
        <div className="create-room-section">
          {showCreateForm ? (
            <div className="create-room-form">
              <input
                type="text"
                placeholder="Room name"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
              />
              <button onClick={createRoom}>Create</button>
              <button onClick={() => setShowCreateForm(false)}>Cancel</button>
            </div>
          ) : (
            <button
              onClick={() => setShowCreateForm(true)}
              className="create-room-btn"
            >
              + Create New Room
            </button>
          )}
        </div>

        <div className="rooms-grid">
          {rooms.length === 0 ? (
            <p className="no-rooms">No rooms available. Create one to get started!</p>
          ) : (
            rooms.map(room => (
              <div
                key={room.id}
                className="room-card"
                onClick={() => onSelectRoom(room)}
              >
                <h3>{room.name}</h3>
                <p>Members: {room.memberCount}</p>
                <small>Created: {new Date(room.createdAt).toLocaleDateString()}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default RoomsList;
