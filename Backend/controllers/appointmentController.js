import Appointment from "../models/appointmentModel.js";
import Doctor from "../models/doctorModel.js";
import User from "../models/userModel.js";

// ✅ Get all appointments for a doctor
export const getDoctorAppointments = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const appointments = await Appointment.find({ doctorId });

    if (!appointments.length) {
      return res.status(200).json([]);
    }

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Error fetching doctor appointments:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ Get all appointments from the database
export const getAllUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find();

    if (!appointments.length) {
      return res.status(200).json([]);
    }

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Error fetching user appointments:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ Get all appointments for a user
export const getSingleUserAppointments = async (req, res) => {
  try {
    const { userId } = req.params;
    const appointments = await Appointment.find({ userId }).sort({ createdAt: -1 });

    if (!appointments.length) {
      return res.status(200).json([]);
    }

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Error fetching user appointments:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ Get all appointments for a Doctor
export const getSingleDoctorAppointments = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const appointments = await Appointment.find({ doctorId }).sort({ createdAt: -1 });

    if (!appointments.length) {
      return res.status(200).json([]);
    }

    res.status(200).json(appointments);
  } catch (error) {
    console.error("Error fetching user appointments:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// // ✅ Create new appointment (booking)
// export const bookAppointment = async (req, res) => {
//   try {
//     const { userId, doctorId, userName, doctorName, date, time, reason, status } = req.body;

//     // Find doctor by name, not by ID
//     const doctor = await Doctor.findOne({ name: doctorName });
//     const user = await User.findById(userId);

//     if (!doctor) {
//       return res.status(404).json({ message: "Doctor not found" });
//     }
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     const newAppointment = new Appointment({
//       userId,
//       doctorId,
//       userName: userName || user.name, // Use provided userName or get from user object
//       doctorName: doctor.name,
//       date,
//       time,
//       reason: reason || "", // Include reason field
//       status: status || "Pending",
//     });

//     const saved = await newAppointment.save();
//     res.status(201).json(saved);
//   } catch (error) {
//     console.error("Error creating appointment:", error);
//     res.status(500).json({ message: "Server Error", error: error.message });
//   }
// };

// ✅ Update appointment status (Approve / Cancel)
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { userName, doctorId, status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const appointment = await Appointment.findById(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    appointment.status = status;
    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Status updated",
      appointment
    });
  } catch (error) {
    console.log("Error updating appointment:", error.message);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// export const updateAppointmentStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { status } = req.body;

//     const appointment = await Appointment.findById(id);
//     if (!appointment) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     appointment.status = status || appointment.status;
//     await appointment.save();

//     res.status(200).json(appointment);
//   } catch (error) {
//     console.error("Error updating appointment:", error);
//     res.status(500).json({ message: "Server Error" });
//   }
// };

// ✅ Delete appointment (Cancel by user)
export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findByIdAndDelete(id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    res.status(200).json({ message: "Appointment cancelled successfully" });
  } catch (error) {
    console.error("Error deleting appointment:", error);
    res.status(500).json({ message: "Server Error" });
  }
};
