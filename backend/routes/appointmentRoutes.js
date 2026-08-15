const express = require("express");

const {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  cancelAppointment,
} = require("../controllers/appointmentController");

const router = express.Router();

router.post("/", createAppointment);

router.get("/my", getMyAppointments);

router.get("/doctor", getDoctorAppointments);

router.put("/:id/status", updateAppointmentStatus);

router.put("/:id/cancel", cancelAppointment);

module.exports = router;