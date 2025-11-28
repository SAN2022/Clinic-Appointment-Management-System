import User from "../models/userModel.js";
import Doctor from "../models/doctorModel.js";
import Appointment from "../models/appointmentModel.js";

// Register
export const registerUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    res.status(201).json({ success: true, message: "User registered", user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email, password });
    if (!user) return res.status(401).json({ success: false, message: "Invalid credentials" });
    res.status(200).json({ success: true, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get all doctors
// export const getAllDoctors = async (req, res) => {
//   try {
//     const doctors = await Doctor.find();
//     res.status(200).json({ success: true, doctors });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// Book appointment
// export const bookAppointment = async (req, res) => {
//   try {
//     const appointment = new Appointment(req.body);
//     await appointment.save();
//     res.status(201).json({ success: true, message: "Appointment booked", appointment });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

// ✅ Create new appointment (booking)
export const bookAppointment = async (req, res) => {
  try {
    const { userId, doctorId, userName, doctorName, date, time, reason, status } = req.body;

    // Find doctor by name, not by ID
    const doctor = await Doctor.findOne({ name: doctorName });
    const user = await User.findById(userId);

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const newAppointment = new Appointment({
      userId,
      doctorId: doctor._id,  // ✅ Use doctor._id instead of undefined doctorId from req.body
      userName: userName || user.name,
      doctorName: doctor.name,
      date,
      time,
      reason: reason || "",
      status: status || "Pending",
    });

    const saved = await newAppointment.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error("Error creating appointment:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Get appointments for user
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.params.userId })
      .populate("doctorName", "name specialty");
    res.status(200).json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
