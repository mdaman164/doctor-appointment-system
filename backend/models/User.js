const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    /* =========================
       BASIC INFORMATION
    ========================= */

    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    /* =========================
       ROLE
    ========================= */

    role: {
      type: String,
      enum: ["patient", "doctor", "admin"],
      default: "patient",
    },

    /* =========================
       DOCTOR INFORMATION
    ========================= */

    specialization: {
      type: String,
      default: "",
      trim: true,
    },

    experience: {
      type: Number,
      default: 0,
      min: 0,
    },

    consultationFee: {
      type: Number,
      default: 0,
      min: 0,
    },

    /* =========================
       DOCTOR AVAILABILITY
    ========================= */

    availableDays: {
      type: [String],
      default: [],
    },

    availableFrom: {
      type: String,
      default: "",
    },

    availableTo: {
      type: String,
      default: "",
    },

    /* =========================
       ACCOUNT STATUS
    ========================= */

    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "User",
  userSchema
);