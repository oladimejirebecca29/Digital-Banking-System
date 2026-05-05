const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    isVerified: {
      type: Boolean,
      default: false
    },
    bvn: String,
    nin: String
  },
  { timestamps: true }
);

// IMPORTANT: THIS LINE MAKES IT A REAL MODEL
module.exports = mongoose.model("User", userSchema);