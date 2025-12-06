import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <Link to="/rooms" style={{ marginRight: "10px" }}>Rooms</Link>
      <Link to="/bookings" style={{ marginRight: "10px" }}>My Bookings</Link>
      <button onClick={logout}>Logout</button>
    </nav>
  );
};

export default Navbar;
