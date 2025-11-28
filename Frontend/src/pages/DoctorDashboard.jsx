import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaCheckCircle, FaTimesCircle, FaCalendarAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { FaUserMd, FaHome } from "react-icons/fa";

const DoctorDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    if (!user?._id) return;
    const fetchAppointments = async () => {
      const res = await axios.get(
        `http://localhost:5000/doctors/${user._id}/appointments`
      );
      setAppointments(res.data.appointments || []);
    };
    fetchAppointments();
  }, [user?._id]);

  const handleStatusUpdate = async (id, status) => {
    const res = await axios.put(
      `http://localhost:5000/doctors/appointments/${id}/status`,
      { status }
    );
    setAppointments((prev) =>
      prev.map((a) => (a._id === id ? { ...a, status: res.data.updated.status } : a))
    );
  };

  const handleLogout = () => {
    logout();
    navigate("/doctor-login", { replace: true });
  };

  // ... JSX unchanged, but add a logout button hooked to handleLogout
  console.log(user.name)
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Clinic Manager</h1>
      <div className="flex gap-4">
      <h2 className="bg-green-800 p-2 font-semibold">Hi! {user.name}</h2>

        <button className="cursor-pointer flex items-center gap-1 hover:text-gray-200" onClick={handleLogout}><FaHome /> Logout</button>
      </div>
    </nav>

      <div className="max-w-5xl mx-auto bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <FaCalendarAlt className="text-blue-600" />
          Doctor Dashboard
        </h2>

        {appointments.length === 0 ? (
          <p className="text-gray-500 text-center mt-6">No appointments yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg">
              <thead>
                <tr className="bg-blue-50 text-gray-700">
                  <th className="p-3 text-left">Patient Name</th>
                  <th className="p-3 text-left">Date</th>
                  <th className="p-3 text-left">Time</th>
                  <th className="p-3 text-left">Status</th>
                  <th className="p-3 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a._id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{a.userName}</td>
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
                    <td className="p-3 flex gap-2">
                      {a.status === "Pending" && (
                        <>
                          <button
                            onClick={() => handleStatusUpdate(a._id, "Approved")}
                            className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg text-sm"
                          >
                            <FaCheckCircle /> Approve
                          </button>
                          <button
                            onClick={() => handleStatusUpdate(a._id, "Cancelled")}
                            className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-sm"
                          >
                            <FaTimesCircle /> Cancel
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
