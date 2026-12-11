
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },

    material: {
      type: String,
      required: [true, "Material is required"],
      trim: true,
      minlength: [2, "Material name is too short"],
      maxlength: [50, "Material name is too long"],
    },

    weight: {
      type: Number,
      required: [true, "Weight is required"],
      min: [0.1, "Weight must be at least 0.1 kg"],
    },

    rate: {
      type: Number,
      required: [true, "Rate is required"],
      min: [0, "Rate cannot be negative"],
    },

    estimatedValue: {
      type: Number,
      required: [true, "Estimated value is required"],
      min: [0, "Estimated value cannot be negative"],
    },

    method: {
      type: String,
      enum: {
        values: ["pickup", "dropoff"],
        message: "Invalid booking method",
      },
      required: true,
    },

    address: {
      type: String,
      default: "",
      trim: true,
      maxlength: [300, "Address is too long"],
    },

    centerName: {
      type: String,
      default: "",
      trim: true,
      maxlength: [100, "Center name is too long"],
    },

    centerLocation: {
      type: String,
      default: "",
      trim: true,
      maxlength: [200, "Center location is too long"],
    },

    date: {
      type: String,
      required: [true, "Booking date is required"],
      trim: true,
    },

    time: {
      type: String,
      required: [true, "Booking time is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

// Improves loading a user's booking history
bookingSchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model("Booking", bookingSchema);
