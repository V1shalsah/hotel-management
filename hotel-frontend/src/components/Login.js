// src/components/Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // import navigate hook
import API from "../api"; // import your axios instance

const Login = () => {
  const [email, setEmail] = useState(""); // define state for email
  const [password, setPassword] = useState(""); // define state for password
  const navigate = useNavigate(); // initialize navigate hook

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/rooms");
    } catch (err) {
      const message = err.response?.data?.error || err.message;
      alert(message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      <button type="submit">Login</button>
    </form>
  );
};

export default Login;
