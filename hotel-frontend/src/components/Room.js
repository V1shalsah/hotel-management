import React, { useState, useEffect } from "react";
import API from "../api";

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  useEffect(() => {
    const fetchRooms = async () => {
      const res = await API.get("/rooms");
      setRooms(res.data);
    };
    fetchRooms();
  }, []);

  const bookRoom = async (roomId) => {
    if (!checkIn || !checkOut) return alert("Select check-in and check-out dates");
    try {
      await API.post("/bookings", { roomId, checkIn, checkOut });
      alert("Room booked successfully!");
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <div>
      <h2>Available Rooms</h2>
      <input type="date" value={checkIn} onChange={e => setCheckIn(e.target.value)} />
      <input type="date" value={checkOut} onChange={e => setCheckOut(e.target.value)} />
      <ul>
        {rooms.map(room => (
          <li key={room._id}>
            {room.roomNumber} - {room.type} - ₹{room.price} - {room.isAvailable ? "Available" : "Booked"}
            {room.isAvailable && <button onClick={() => bookRoom(room._id)}>Book</button>}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Rooms;
