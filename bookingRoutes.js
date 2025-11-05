import express from "express";
import Booking from "../models/bookingModel.js";

const router = express.Router();

// POST - Create a new booking
router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ message: "Booking successfully created", booking });
  } catch (err) {
    res
      .status(400)
      .json({ message: "Error creating booking", error: err.message });
  }
});

// GET - Fetch all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bookings" });
  }
});

export default router;
