import { useState } from "react";
import axios from "axios";

export default function AppointmentForm() {
  const [form, setForm] = useState({ patientName: "", doctorId: "", date: "", time: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/appointments", form);
    alert("Appointment booked successfully!");
    setForm({ patientName: "", doctorId: "", date: "", time: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded-lg shadow-md space-y-3 max-w-md">
      <h2 className="text-lg font-semibold">Book Appointment</h2>
      <input className="w-full border p-2 rounded" placeholder="Patient Name"
        value={form.patientName} onChange={(e) => setForm({ ...form, patientName: e.target.value })} />
      <input className="w-full border p-2 rounded" placeholder="Doctor ID"
        value={form.doctorId} onChange={(e) => setForm({ ...form, doctorId: e.target.value })} />
      <input className="w-full border p-2 rounded" type="date"
        value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
      <input className="w-full border p-2 rounded" type="time"
        value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
      <button className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 transition">Book</button>
    </form>
  );
}
