import express from "express";
import {
  registerUser,
  loginUser,
  // getAllDoctors,
  bookAppointment,
  getAppointments,
} from "../controllers/userController.js";

const router = express.Router();

// Register new user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// Get all doctors
// router.get("/doctors", getAllDoctors);

// Book appointment
router.post("/book-appointment", bookAppointment);

// Get user's appointments
router.get("/appointments/:userId", getAppointments);

export default router;