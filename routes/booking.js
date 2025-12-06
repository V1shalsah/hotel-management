import express from "express";
import Booking from "../models/booking.js";
import Room from "../models/room.js";
import Customer from "../models/customer.js";
import jwt from "jsonwebtoken";

const router = express.Router();
const SECRET_KEY = "your_secret_key";

// Middleware to check JWT
const auth = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.customerId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// CREATE Booking
router.post("/", auth, async (req, res) => {
  try {
    const { roomId, checkIn, checkOut } = req.body;

    const room = await Room.findById(roomId);
    if (!room || !room.isAvailable) return res.status(400).json({ error: "Room not available" });

    const totalDays = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
    const totalPrice = totalDays * room.price;

    const booking = await Booking.create({
      customer: req.customerId,
      room: roomId,
      checkIn,
      checkOut,
      totalPrice,
    });

    await Customer.findByIdAndUpdate(req.customerId, { $push: { bookings: booking._id } });
    await Room.findByIdAndUpdate(roomId, { isAvailable: false });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET Customer Bookings
router.get("/mybookings", auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ customer: req.customerId }).populate("room");
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
