const express = require("express");

const {
  getMyDoctorProfile,
  updateMyDoctorProfile,
} = require("../controllers/doctorController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/*
  GET /api/doctors/profile

  Logged-in doctor can view own profile
*/
router.get(
  "/profile",
  authMiddleware,
  getMyDoctorProfile
);

/*
  PUT /api/doctors/profile

  Logged-in doctor can update own profile
*/
router.put(
  "/profile",
  authMiddleware,
  updateMyDoctorProfile
);

module.exports = router;