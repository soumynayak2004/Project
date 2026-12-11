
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

    res.status(200).json({
      success: true,
      message: "Booking permanently deleted",
    });
  } catch (error) {
    console.error("Delete Booking Error:", error);

    res.status(500).json({
      message: "Unable to delete booking",
    });
  }
});
