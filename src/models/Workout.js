const mongoose = require("mongoose");

const workoutSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    type: {
      type: String,
      required: true,
      trim: true
    },
    value: {
      type: Number,
      required: true
    },
    unit: {
      type: String,
      default: "km",
      trim: true
    },
    durationMinutes: {
      type: Number,
      default: 0
    },
    date: {
      type: String,
      default: ""
    },
    timestamp: {
      type: Number,
      default: () => Date.now()
    }
  },
  {
    versionKey: false
  }
);

workoutSchema.index({ timestamp: -1 });

module.exports = mongoose.model("Workout", workoutSchema);
