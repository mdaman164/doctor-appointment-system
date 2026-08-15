const mongoose = require("mongoose");
const Appointment = require("../models/Appointment");

/* =========================
   CREATE APPOINTMENT
========================= */

const createAppointment = async (req, res) => {
  try {
    const {
      patient,
      doctor,
      date,
      time,
      notes,
    } = req.body;

    if (!patient || !doctor || !date || !time) {
      return res.status(400).json({
        success: false,
        message:
          "Patient, doctor, date and time are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(patient) ||
      !mongoose.Types.ObjectId.isValid(doctor)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid patient or doctor ID",
      });
    }

    const appointment =
      await Appointment.create({
        patient,
        doctor,
        date,
        time,
        notes: notes || "",
        status: "pending",
      });

    const populatedAppointment =
      await Appointment.findById(
        appointment._id
      )
        .populate(
          "patient",
          "name email phone"
        )
        .populate(
          "doctor",
          "name email phone specialization consultationFee experience"
        );

    res.status(201).json({
      success: true,
      message:
        "Appointment booked successfully",
      appointment: populatedAppointment,
    });
  } catch (error) {
    console.error(
      "CREATE APPOINTMENT ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: "Failed to book appointment",
      error: error.message,
    });
  }
};

/* =========================
   GET MY APPOINTMENTS
========================= */

const getMyAppointments = async (
  req,
  res
) => {
  try {
    const patientId =
      req.query.patient;

    if (!patientId) {
      return res.status(400).json({
        success: false,
        message: "Patient ID is required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(
        patientId
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid patient ID",
      });
    }

    const appointments =
      await Appointment.find({
        patient: patientId,
      })
        .populate(
          "doctor",
          "name email phone specialization consultationFee experience"
        )
        .sort({
          createdAt: -1,
        });

    res.json({
      success: true,
      appointments,
    });
  } catch (error) {
    console.error(
      "GET MY APPOINTMENTS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to load appointments",
      error: error.message,
    });
  }
};

/* =========================
   GET DOCTOR APPOINTMENTS
========================= */

const getDoctorAppointments = async (
  req,
  res
) => {
  try {
    const doctorId =
      req.query.doctor;

    if (!doctorId) {
      return res.status(400).json({
        success: false,
        message: "Doctor ID is required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(
        doctorId
      )
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID",
      });
    }

    const appointments =
      await Appointment.find({
        doctor: doctorId,
      })
        .populate(
          "patient",
          "name email phone"
        )
        .populate(
          "doctor",
          "name email phone specialization consultationFee experience"
        )
        .sort({
          createdAt: -1,
        });

    res.json({
      success: true,
      appointments,
    });
  } catch (error) {
    console.error(
      "GET DOCTOR APPOINTMENTS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to load doctor appointments",
      error: error.message,
    });
  }
};

/* =========================
   UPDATE APPOINTMENT STATUS
========================= */

const updateAppointmentStatus =
  async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const allowedStatuses = [
        "pending",
        "confirmed",
        "cancelled",
        "completed",
      ];

      if (
        !allowedStatuses.includes(status)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid appointment status",
        });
      }

      if (
        !mongoose.Types.ObjectId.isValid(id)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid appointment ID",
        });
      }

      const appointment =
        await Appointment.findByIdAndUpdate(
          id,
          {
            status,
          },
          {
            new: true,
          }
        )
          .populate(
            "patient",
            "name email phone"
          )
          .populate(
            "doctor",
            "name email phone specialization consultationFee experience"
          );

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: "Appointment not found",
        });
      }

      res.json({
        success: true,
        message:
          `Appointment ${status} successfully`,
        appointment,
      });
    } catch (error) {
      console.error(
        "UPDATE APPOINTMENT STATUS ERROR:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to update appointment status",
        error: error.message,
      });
    }
  };

/* =========================
   CANCEL APPOINTMENT
========================= */

const cancelAppointment =
  async (req, res) => {
    try {
      const { id } = req.params;

      if (
        !mongoose.Types.ObjectId.isValid(id)
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid appointment ID",
        });
      }

      const appointment =
        await Appointment.findByIdAndUpdate(
          id,
          {
            status: "cancelled",
          },
          {
            new: true,
          }
        )
          .populate(
            "patient",
            "name email phone"
          )
          .populate(
            "doctor",
            "name email phone specialization"
          );

      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: "Appointment not found",
        });
      }

      res.json({
        success: true,
        message:
          "Appointment cancelled successfully",
        appointment,
      });
    } catch (error) {
      console.error(
        "CANCEL APPOINTMENT ERROR:",
        error
      );

      res.status(500).json({
        success: false,
        message:
          "Failed to cancel appointment",
        error: error.message,
      });
    }
  };

/* =========================
   EXPORTS
========================= */

module.exports = {
  createAppointment,
  getMyAppointments,
  getDoctorAppointments,
  updateAppointmentStatus,
  cancelAppointment,
};