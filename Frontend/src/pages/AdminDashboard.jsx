import { useEffect, useState } from "react";
import {
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
  FaCheckCircle,
  FaTrashAlt,
} from "react-icons/fa";

const AdminDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);

  // Fetch all data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [doctorsRes, usersRes, appointmentsRes] = await Promise.all([
          fetch("http://localhost:5000/doctors"),
          fetch("http://localhost:5000/users"),
          fetch("http://localhost:5000/appointments"),
        ]);

        const doctorsData = await doctorsRes.json();
        const usersData = await usersRes.json();
        const appointmentsData = await appointmentsRes.json();

        setDoctors(doctorsData);
        setUsers(usersData);
        setAppointments(appointmentsData);
      } catch (error) {
        console.error("Error loading admin data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [refresh]);

  // Approve Doctor
  const handleApproveDoctor = async (id) => {
    try {
      const res = await fetch(
        `http://localhost:5000/doctors/${id}/approve`,
        { method: "PUT" }
      );
      if (res.ok) {
        alert("Doctor approved successfully!");
        setRefresh(!refresh);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Delete Appointment
  const handleDeleteAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?"))
      return;

    try {
      const res = await fetch(
        `http://localhost:5000/appointments/${id}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        alert("Appointment deleted successfully!");
        setRefresh(!refresh);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Delete User
  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to remove this user?")) return;

    try {
      const res = await fetch(`http://localhost:5000/users/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        alert("User deleted successfully!");
        setRefresh(!refresh);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg text-gray-600">
        Loading admin dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">
          Manage doctors, users, and appointments efficiently
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow rounded-2xl p-6 flex items-center">
          <FaUserMd className="text-blue-500 text-3xl mr-4" />
          <div>
            <h2 className="text-gray-700 text-lg font-semibold">Doctors</h2>
            <p className="text-2xl font-bold">{doctors.length}</p>
          </div>
        </div>

        <div className="bg-white shadow rounded-2xl p-6 flex items-center">
          <FaUsers className="text-green-500 text-3xl mr-4" />
          <div>
            <h2 className="text-gray-700 text-lg font-semibold">Users</h2>
            <p className="text-2xl font-bold">{users.length}</p>
          </div>
        </div>

        <div className="bg-white shadow rounded-2xl p-6 flex items-center">
          <FaCalendarCheck className="text-purple-500 text-3xl mr-4" />
          <div>
            <h2 className="text-gray-700 text-lg font-semibold">
              Appointments
            </h2>
            <p className="text-2xl font-bold">{appointments.length}</p>
          </div>
        </div>
      </div>

      {/* Data Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Doctors Table */}
        <div className="bg-white rounded-2xl shadow p-5 overflow-x-auto">
          <h2 className="text-xl font-semibold text-blue-700 mb-3">
            Doctors List
          </h2>
          <table className="w-full text-sm border">
            <thead className="bg-blue-100">
              <tr>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Specialization</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((doc) => (
                <tr key={doc._id} className="text-center">
                  <td className="border p-2">{doc.name}</td>
                  <td className="border p-2">{doc.specialization}</td>
                  <td
                    className={`border p-2 ${
                      doc.isApproved ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {doc.isApproved ? "Approved" : "Pending"}
                  </td>
                  <td className="border p-2">
                    {!doc.isApproved && (
                      <button
                        onClick={() => handleApproveDoctor(doc._id)}
                        className="flex items-center gap-1 text-white bg-green-600 hover:bg-green-700 px-3 py-1 rounded-full text-xs mx-auto"
                      >
                        <FaCheckCircle /> Approve
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-2xl shadow p-5 overflow-x-auto">
          <h2 className="text-xl font-semibold text-green-700 mb-3">
            Users List
          </h2>
          <table className="w-full text-sm border">
            <thead className="bg-green-100">
              <tr>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="text-center">
                  <td className="border p-2">{u.name}</td>
                  <td className="border p-2">{u.email}</td>
                  <td className="border p-2">
                    <button
                      onClick={() => handleDeleteUser(u._id)}
                      className="flex items-center gap-1 text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded-full text-xs mx-auto"
                    >
                      <FaTrashAlt /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Appointments Table */}
        <div className="bg-white rounded-2xl shadow p-5 overflow-x-auto">
          <h2 className="text-xl font-semibold text-purple-700 mb-3">
            Appointments
          </h2>
          <table className="w-full text-sm border">
            <thead className="bg-purple-100">
              <tr>
                <th className="p-2 border">Doctor</th>
                <th className="p-2 border">User</th>
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Status</th>
                <th className="p-2 border">Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((a) => (
                <tr key={a._id} className="text-center">
                  <td className="border p-2">{a.doctorName}</td>
                  <td className="border p-2">{a.userName}</td>
                  <td className="border p-2">{a.date}</td>
                  <td
                    className={`border p-2 ${
                      a.status === "confirmed"
                        ? "text-green-600"
                        : a.status === "cancelled"
                        ? "text-red-500"
                        : "text-gray-500"
                    }`}
                  >
                    {a.status}
                  </td>
                  <td className="border p-2">
                    <button
                      onClick={() => handleDeleteAppointment(a._id)}
                      className="flex items-center gap-1 text-white bg-red-600 hover:bg-red-700 px-3 py-1 rounded-full text-xs mx-auto"
                    >
                      <FaTrashAlt /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
