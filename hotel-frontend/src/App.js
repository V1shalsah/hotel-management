import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Rooms from "./components/Rooms";
import Bookings from "./components/Bookings";
import Navbar from "./components/Navbar";

const App = () => {
  const token = localStorage.getItem("token");

  return (
    <BrowserRouter>
      {token && <Navbar />}
      <Routes>
        <Route path="/login" element={token ? <Navigate to="/rooms" /> : <Login />} />
        <Route path="/register" element={token ? <Navigate to="/rooms" /> : <Register />} />
        <Route path="/rooms" element={token ? <Rooms /> : <Navigate to="/login" />} />
        <Route path="/bookings" element={token ? <Bookings /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to={token ? "/rooms" : "/login"} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
