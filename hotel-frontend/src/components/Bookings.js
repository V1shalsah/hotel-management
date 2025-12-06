import React, { useEffect, useState } from "react";
import API from "../api";

const Bookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const res = await API.get("/bookings/mybookings");
      setBookings(res.data);
    };
    fetchBookings();
  }, []);

  return (
    <div>
      <h2>My Bookings</h2>
      <ul>
        {bookings.map(b => (
          <li key={b._id}>
            Room {b.room.roomNumber} - {b.room.type} - ₹{b.totalPrice} - {b.status}
            <br />
            {new Date(b.checkIn).toLocaleDateString()} to {new Date(b.checkOut).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Bookings;
