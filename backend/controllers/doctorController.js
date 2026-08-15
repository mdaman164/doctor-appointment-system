const mongoose = require("mongoose");
const User = require("../models/User");

/* =========================
   GET MY DOCTOR PROFILE
========================= */

const getMyDoctorProfile = async (req, res) => {
  try {
    const userId =
      req.user?.id ||
      req.user?._id ||
      req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const doctor = await User.findById(userId).select(
      "-password"
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    if (doctor.role !== "doctor") {
      return res.status(403).json({
        success: false,
        message:
          "Only doctors can access doctor profile",
      });
    }

    res.json({
      success: true,
      doctor,
    });
  } catch (error) {
    console.error(
      "GET DOCTOR PROFILE ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to load doctor profile",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE MY DOCTOR PROFILE
========================= */

const updateMyDoctorProfile = async (req, res) => {
  try {
    const userId =
      req.user?.id ||
      req.user?._id ||
      req.user?.userId;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID",
      });
    }

    const doctor = await User.findById(userId);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found",
      });
    }

    if (doctor.role !== "doctor") {
      return res.status(403).json({
        success: false,
        message:
          "Only doctors can update doctor profile",
      });
    }

    const {
      name,
      specialization,
      experience,
      consultationFee,
      phone,
      availableDays,
      availableFrom,
      availableTo,
    } = req.body;

    /* =========================
       VALIDATION
    ========================= */

    if (
      name !== undefined &&
      (!String(name).trim() ||
        String(name).trim().length < 2)
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid name is required",
      });
    }

    if (
      phone !== undefined &&
      !String(phone).trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Valid phone number is required",
      });
    }

    if (
      experience !== undefined &&
      (Number.isNaN(Number(experience)) ||
        Number(experience) < 0)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Experience must be a valid positive number",
      });
    }

    if (
      consultationFee !== undefined &&
      (Number.isNaN(Number(consultationFee)) ||
        Number(consultationFee) < 0)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Consultation fee must be a valid positive number",
      });
    }

    if (
      availableDays !== undefined &&
      !Array.isArray(availableDays)
    ) {
      return res.status(400).json({
        success: false,
        message:
          "availableDays must be an array",
      });
    }

    /* =========================
       UPDATE BASIC DETAILS
    ========================= */

    if (name !== undefined) {
      doctor.name = String(name).trim();
    }

    if (phone !== undefined) {
      doctor.phone = String(phone).trim();
    }

    /* =========================
       UPDATE DOCTOR DETAILS
    ========================= */

    if (specialization !== undefined) {
      doctor.specialization =
        String(specialization).trim();
    }

    if (experience !== undefined) {
      doctor.experience = Number(experience);
    }

    if (consultationFee !== undefined) {
      doctor.consultationFee =
        Number(consultationFee);
    }

    /* =========================
       UPDATE AVAILABILITY
    ========================= */

    if (availableDays !== undefined) {
      doctor.availableDays =
        availableDays.map((day) =>
          String(day).trim()
        );
    }

    if (availableFrom !== undefined) {
      doctor.availableFrom =
        String(availableFrom).trim();
    }

    if (availableTo !== undefined) {
      doctor.availableTo =
        String(availableTo).trim();
    }

    await doctor.save();

    const updatedDoctor =
      await User.findById(userId).select(
        "-password"
      );

    res.json({
      success: true,
      message: "Doctor profile updated successfully",
      doctor: updatedDoctor,
    });
  } catch (error) {
    console.error(
      "UPDATE DOCTOR PROFILE ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to update doctor profile",
      error: error.message,
    });
  }
};

module.exports = {
  getMyDoctorProfile,
  updateMyDoctorProfile,
};