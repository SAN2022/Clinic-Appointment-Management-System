import { useEffect, useState } from "react";
import axios from "axios";

export default function AppointmentList() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      const res = await axios.get("http://localhost:5000/appointments");
      // const res = await axios.get("http://localhost:5000/users/appointments/:userId");
      setAppointments(res.data);
    };
    fetchAppointments();
  }, []);

  return (
    <div className="bg-white shadow-md rounded-lg p-4 mt-6">
      <h2 className="text-lg font-semibold mb-2">Recent Appointments</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left border">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border">Patient</th>
              <th className="p-2 border">Doctor</th>
              <th className="p-2 border">Date</th>
              <th className="p-2 border">Time</th>
              <th className="p-2 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => (
              <tr key={a._id} className="hover:bg-gray-50">
                <td className="p-2 border">{a.patientName}</td>
                <td className="p-2 border">{a.doctorId?.name}</td>
                <td className="p-2 border">{a.date}</td>
                <td className="p-2 border">{a.time}</td>
                <td className="p-2 border text-yellow-600">{a.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}