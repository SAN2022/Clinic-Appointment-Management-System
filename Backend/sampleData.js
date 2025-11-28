import mongoose from "mongoose";
import dotenv from "dotenv";
import Doctor from "./models/doctorModel.js";
import User from "./models/userModel.js";
import Appointment from "./models/appointmentModel.js";
import connectDB from './config/db.js'

dotenv.config();

// const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/clinicDB";

connectDB()

// ---- SAMPLE DATA ----

// 👩‍⚕️ Doctors
const sampleDoctors = [
  {
    name: "Dr. Priya Raman",
    specialty: "Dermatologist",
    experience: 10,
    phone: "9876543210",
    availableDays: ["Monday", "Wednesday", "Friday"],
    availableTime: "10:00 AM - 4:00 PM",
  },
  {
    name: "Dr. Aravind Krishnan",
    specialty: "Cardiologist",
    experience: 8,
    phone: "9876501234",
    availableDays: ["Tuesday", "Thursday", "Saturday"],
    availableTime: "9:00 AM - 3:00 PM",
  },
  {
    name: "Dr. Meena Suresh",
    specialty: "Pediatrician",
    experience: 12,
    phone: "9789098765",
    availableDays: ["Monday", "Thursday"],
    availableTime: "11:00 AM - 5:00 PM",
  },
];

// 👨‍💻 Users (Patients)
const sampleUsers = [
  {
    name: "Karthik R",
    email: "karthik@example.com",
    password: "123456", // in production hash it
    role: "patient",
  },
  {
    name: "Anitha S",
    email: "anitha@example.com",
    password: "123456",
    role: "patient",
  },
];

// 🗓️ Appointments
const sampleAppointments = [
  {
    userId: null, // will replace after inserting users
    doctorId: null, // will replace after inserting doctors
    date: "2025-10-25",
    time: "10:30 AM",
    reason: "Regular Checkup",
    status: "Pending",
  },
  {
    userId: null,
    doctorId: null,
    date: "2025-10-26",
    time: "2:00 PM",
    reason: "Skin allergy consultation",
    status: "Approved",
  },
];

const importData = async () => {
  try {
    await connectDB();

    // Clear old data
    await Appointment.deleteMany();
    await Doctor.deleteMany();
    await User.deleteMany();

    console.log("🧹 Old data cleared");

    // Insert new data
    const createdDoctors = await Doctor.insertMany(sampleDoctors);
    const createdUsers = await User.insertMany(sampleUsers);

    // Replace IDs for appointments
    sampleAppointments[0].userId = createdUsers[0]._id;
    sampleAppointments[0].doctorId = createdDoctors[0]._id;
    sampleAppointments[1].userId = createdUsers[1]._id;
    sampleAppointments[1].doctorId = createdDoctors[1]._id;

    await Appointment.insertMany(sampleAppointments);

    console.log("✅ Sample Data Imported Successfully");
    process.exit();
  } catch (error) {
    console.error("❌ Error with sample data import:", error);
    process.exit(1);
  }
};

importData();
