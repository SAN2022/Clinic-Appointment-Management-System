import express from "express";
import {
  // bookAppointment,
  // getUserAppointments,
  // getAppointmentById,
  updateAppointmentStatus,
  deleteAppointment,
  getAllUserAppointments,
  getSingleUserAppointments,
  getSingleDoctorAppointments,
} from "../controllers/appointmentController.js";

const router = express.Router();

/**
 * @route   POST /api/appointments/book-appointment
 * @desc    Book a new appointment
 * @access  Public / (you can later add auth middleware)
 */
// router.post("/book-appointment", bookAppointment);

/**
 * @route   GET /api/appointments
 * @desc    Get all appointments
 * @access  Public / (can be protected for admin or doctor)
 */
router.get("/", getAllUserAppointments);

/**
 * @route   GET /api/appointments/:id
 * @desc    Get a specific appointment by ID
 * @access  Public
 */
// router.get("/:id", getAppointmentById);

router.get("/user/:userId", getSingleUserAppointments);
// router.get("/:id", getSingleUserAppointments);

router.get("/doctor/:doctorId", getSingleDoctorAppointments);

/**
 * @route   PUT /api/appointments/:id
 * @desc    Update appointment status (Pending → Confirmed, etc.)
 * @access  Public / (you can later protect for doctor/admin)
 */
router.put("/:id", updateAppointmentStatus);

/**
 * @route   DELETE /api/appointments/:id
 * @desc    Delete an appointment
 * @access  Public / (you can later protect for admin)
 */
router.delete("/:id", deleteAppointment);

export default router;

// import express from "express";
// import {
//   getDoctorAppointments,
//   updateAppointmentStatus,
//   createAppointment,
//   getUserAppointments,
//   deleteAppointment,
// } from "../controllers/appointmentController.js";
// import Appointment from "../models/appointmentModel.js";

// const router = express.Router();

// // ✅ Doctor routes
// router.get("/doctor/:doctorId", getDoctorAppointments);
// router.put("/:id", updateAppointmentStatus);

// // ✅ Patient routes
// router.get("/user/:userId", getUserAppointments);
// router.post("/", createAppointment);
// router.delete("/:id", deleteAppointment);

// // router.post("/", async (req, res) => {
// //   console.log("Incoming appointment data:", req.body);
// //   try {
// //     const appointment = await Appointment.create(req.body);
// //     res.status(201).json(appointment);
// //   } catch (error) {
// //     console.error("Error creating appointment:", error);
// //     res.status(500).json({ message: "Failed to create appointment" });
// //   }
// // });

// export default router;

// // import express from "express";
// // import {
// //   createAppointment,
// //   getAppointments,
// //   updateAppointmentStatus,
// // } from "../controllers/appointmentController.js";

// // const router = express.Router();

// // // Fetch all appointments for a doctor
// // router.get("/doctor/:doctorId", getDoctorAppointments);

// // // Update appointment status (Approved / Cancelled)
// // router.put("/:id", updateAppointmentStatus);

// // // router.post("/", createAppointment);
// // // router.get("/", getAppointments);
// // // router.put("/:id", updateAppointmentStatus);

// // export default router;