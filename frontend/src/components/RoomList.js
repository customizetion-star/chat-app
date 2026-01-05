import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import '../styles/RoomList.css';

const RoomList = ({ onSelectRoom, currentUserId }) => {
  const [rooms, setRooms] = useState([]);
  const [newRoom, setNewRoom] = useState({ name: '', description: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`${API_BASE_URL}/api/rooms`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRooms(response.data);
    } catch (err) {
      console.error('Error fetching rooms:', err);
    }
  };

  const handleCreateRoom = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`${API_BASE_URL}/api/rooms`, newRoom, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRooms([...rooms, response.data.room]);
      setNewRoom({ name: '', description: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create room');
    } finally {
      setLoading(false);
    }
  };

  const handleJoinRoom = async (roomId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `${API_BASE_URL}/api/rooms/${roomId}/join`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onSelectRoom(roomId);
    } catch (err) {
      console.error('Error joining room:', err);
    }
  };

  return (
    <div className="room-list-container">
      <h2>Chat Rooms</h2>

      <div className="create-room-section">
        <h3>Create New Room</h3>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleCreateRoom}>
          <input
            type="text"
            placeholder="Room name"
            value={newRoom.name}
            onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Description (optional)"
            value={newRoom.description}
            onChange={(e) =>
              setNewRoom({ ...newRoom, description: e.target.value })
            }
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Room'}
          </button>
        </form>
      </div>

      <div className="rooms-section">
        <h3>Available Rooms</h3>
        {rooms.length === 0 ? (
          <p>No rooms available. Create one to get started!</p>
        ) : (
          rooms.map((room) => (
            <div key={room._id} className="room-card">
              <div className="room-info">
                <h4>{room.name}</h4>
                <p>{room.description || 'No description'}</p>
                <small>{room.members?.length || 0} members</small>
              </div>
              <button
                onClick={() => handleJoinRoom(room._id)}
                className="join-button"
              >
                Join Room
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RoomList;
