import express from "express";
import {
  registerDoctor,
  loginDoctor,
  getAllDoctors,
  getDoctorProfile,
  updateDoctorProfile,
  getDoctorAppointments,
  updateAppointmentStatus,
} from "../controllers/doctorController.js";

const router = express.Router();

// Register new user
router.post("/register", registerDoctor);

// Login user
router.post("/login", loginDoctor);

// Get all doctors
router.get("/", getAllDoctors);

// Get doctor profile
router.get("/:doctorId", getDoctorProfile);

// Update doctor profile
router.put("/:doctorId", updateDoctorProfile);

// Get appointments for a specific doctor
router.get("/:doctorId/appointments", getDoctorAppointments);

// Update appointment status (Approved, Cancelled, Completed)
router.put("/appointments/:appointmentId/status", updateAppointmentStatus);

export default router;