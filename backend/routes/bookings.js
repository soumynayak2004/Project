
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Booking = require("../models/booking");
const { verifyToken } = require("./auth");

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
