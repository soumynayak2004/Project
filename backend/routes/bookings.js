
const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const Booking = require("../models/booking");

const router = express.Router();

// Verify logged-in user
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Please login first",
    });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired login session",
    });
  }
}

// Create booking
router.post("/", verifyToken, async (req, res) => {
  try {
    const {
      material,
      weight,
      rate,
      estimatedValue,
      method,
      address,
      centerName,
      centerLocation,
      date,
      time,
    } = req.body;

    if (
      !material ||
      !weight ||
      Number(weight) <= 0 ||
      rate === undefined ||
      Number(rate) < 0 ||
      estimatedValue === undefined ||
      Number(estimatedValue) < 0 ||
      !date ||
      !time
    ) {
      return res.status(400).json({
        message: "Please provide valid waste and booking details",
      });
    }

    if (method === "pickup" && !address?.trim()) {
      return res.status(400).json({
        message: "Pickup address is required",
      });
    }

    if (method === "dropoff" && (!centerName || !centerLocation)) {
      return res.status(400).json({
        message: "Please select a recycling center",
      });
    }

    if (!["pickup", "dropoff"].includes(method)) {
      return res.status(400).json({
        message: "Invalid booking method",
      });
    }

    const booking = new Booking({
      user: req.userId,
      material,
      weight: Number(weight),
      rate: Number(rate),
      estimatedValue: Number(estimatedValue),
      method,
      address: method === "pickup" ? address.trim() : "",
      centerName: method === "dropoff" ? centerName : "",
      centerLocation: method === "dropoff" ? centerLocation : "",
      date,
      time,
    });

    await booking.save();

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    console.error("Booking Error:", error);

    return res.status(500).json({
      message: "Unable to create booking",
    });
  }
});

// Get bookings belonging to the logged-in user
router.get("/my-bookings", verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.userId,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      bookings,
    });
  } catch (error) {
    console.error("Fetch Bookings Error:", error);

    return res.status(500).json({
      message: "Unable to fetch bookings",
    });
  }
});

// Cancel a pending booking
router.patch("/:id/cancel", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid booking ID",
      });
    }

    const booking = await Booking.findOne({
      _id: id,
      user: req.userId,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    if (booking.status !== "Pending") {
      return res.status(400).json({
        message: "Only pending bookings can be cancelled",
      });
    }

    booking.status = "Cancelled";
    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    console.error("Cancel Booking Error:", error);

    return res.status(500).json({
      message: "Unable to cancel booking",
    });
  }
});

// Permanently delete a booking
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid booking ID",
      });
    }

    const booking = await Booking.findOneAndDelete({
      _id: id,
      user: req.userId,
    });

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking permanently deleted",
    });
  } catch (error) {
    console.error("Delete Booking Error:", error);

    return res.status(500).json({
      message: "Unable to delete booking",
    });
  }
});

module.exports = router;
