import { useEffect, useState } from "react";
import axios from "axios";
import { FaCalendarPlus, FaTrashAlt, FaCalendarAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import BookAppointment from "./BookAppointment";
import Navbar from "../components/Navbar";
import PatientNavbar from "./PatientNavbar";
import { Link, useNavigate } from "react-router-dom";
import { FaUserMd, FaHome } from "react-icons/fa";

const PatientDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAppointments, setShowAppointments] = useState(false);
  const [bookAppointment, setBookAppointment] = useState(true)
  // Fetch appointments & doctors
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [appointmentRes, doctorRes] = await Promise.all([
          // http://localhost:5000/users/appointments/68fb40c28c2b76cb6308a315
          axios.get(`http://localhost:5000/users/appointments/${user?._id}`),
          axios.get("http://localhost:5000/doctors"),
        ]);
        console.log("appointment payload:", appointmentRes.data.appointments);
        console.log("doctor payload:", doctorRes.data.doctors); 

        setAppointments(appointmentRes.data.appointments);
        setDoctors(doctorRes.data.doctors);

        // console.log(appointments)
        // console.log(doctors)
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };
    if (user?._id) fetchData();
  }, [user, appointments]);

  // Handle booking new appointment
  // const handleBook = async (e) => {
  //   e.preventDefault();
  //   setLoading(true);

  //   // Add validation to ensure user exists
  //   if (!user || !user._id) {
  //     alert("Please login to book an appointment");
  //     navigate("/login");
  //     return;
  //   }

  //   try {
  //     const res = await fetch("http://localhost:5000/users/appointments/book-appointment", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({
  //         ...formData,
  //         userId: user._id,
  //         userName: user.name,
  //         status: "Pending",
  //       }),
  //     });

  //     const data = await res.json();

  //     if (res.ok) {
  //       alert("Appointment booked successfully!");
  //       navigate("/dashboard");
  //     } else {
  //       alert(data.message || "Failed to book appointment. Please try again.");
  //       console.error("Error response:", data);
  //     }
  //   } catch (error) {
  //     console.error("Booking error:", error);
  //     alert("Error booking appointment.");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  // const handleCancel = async (id) => {
  //   try {
  //     await axios.delete(`http://localhost:5000/appointments/${id}`);
  //     setAppointments((prev) => prev.filter((a) => a._id !== id));
  //   } catch (err) {
  //     console.error("Error cancelling appointment:", err);
  //   }
  // };

  const listAppointments = () =>{
    setShowAppointments(true)
    setBookAppointment(false)
  }
  const bookAnAppointment = () =>{
    setBookAppointment(true)
    setShowAppointments(false)
  }
  const handleLogout = () => {
    logout();               // clear context + localStorage
    navigate("/login", { replace: true });  // send user back to login
  };

  console.log(user.name)
  return (
    <>
      {/* <PatientNavbar/> */}
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Clinic Manager</h1>
      <div className="flex gap-4">
        <h2 className="bg-green-800 p-2 font-semibold">Hi! {user.name}</h2>
        <button className="cursor-pointer flex items-center gap-1 hover:text-gray-200"  onClick={bookAnAppointment}><FaUserMd /> Book an Appointment</button>
        <button className="cursor-pointer flex items-center gap-1 hover:text-gray-200" onClick={listAppointments}><FaHome /> Your Appointments</button>
        <button className="cursor-pointer flex items-center gap-1 hover:text-gray-200" onClick={handleLogout}><FaHome /> Logout</button>
        {/* <Link to="/login" className="flex items-center gap-1 hover:text-gray-200"><FaUserMd /> Doctor Login</Link> */}
        {/* <Link to="/appointments" className="flex items-center gap-1 hover:text-gray-200"><FaCalendarAlt /> Appointments</Link> */}
        {/* <Link to="/doctors" className="flex items-center gap-1 hover:text-gray-200"><FaUserMd /> Doctors</Link> */}
      </div>
    </nav>

    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <FaCalendarAlt className="text-blue-600" />
          Patient Dashboard
        </h2>

        {/* Book Appointment */}

        {bookAppointment && <BookAppointment/>}

        {/* Appointments List */}
        {showAppointments && (
            <div className="overflow-x-auto">
            <h2 className="text-2xl font-bold text-blue-800 py-4">Your Appointments</h2>
              <table className="min-w-full border border-gray-200 rounded-lg">
                <thead>
                  <tr className="bg-blue-50 text-gray-700">
                    <th className="p-3 text-left">Doctor</th>
                    {/* <th className="p-3 text-left">Specialty</th> */}
                    <th className="p-3 text-left">Date</th>
                    <th className="p-3 text-left">Time</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-left">Reason</th>
                    <th className="p-3 text-left">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((a) => (
                    <tr key={a._id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{a.doctorName}</td>
                      {/* <td className="p-3">{a.specialty}</td> */}
                      <td className="p-3">{a.date}</td>
                      <td className="p-3">{a.time}</td>
                      <td
                        className={`p-3 font-medium ${
                          a.status === "Approved"
                            ? "text-green-600"
                            : a.status === "Cancelled"
                            ? "text-red-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {a.status}
                      </td>
                      <td>{a.reason}</td>
                      <td className="p-3">
                        {a.status === "Pending" && (
                          <button
                            onClick={() => handleCancel(a._id)}
                            className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                          >
                            <FaTrashAlt /> Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {appointments.length === 0 && (
                <p className="text-gray-500 text-center mt-6">
                  No appointments yet. Book one above!
                </p>
              )}
            </div>
        )}
      </div>
    </div>
  </>
  );
};

export default PatientDashboard;
