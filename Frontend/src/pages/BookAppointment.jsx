import React, { useState, useEffect } from "react"; 
import { useNavigate } from "react-router-dom";
import { FaCalendarAlt, FaUserMd, FaClock, FaNotesMedical } from "react-icons/fa";
import { useAuth } from "../context/AuthContext"; // Add this import

const BookAppointment = () => { 
  const { user } = useAuth(); 
  // console.log(user);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [doctors, setDoctors] = useState([]);

  console.log("Current user:", user); // Check what's in console
  console.log("User _id:", user?._id); // Check if _id exis

  const emptyForm = { 
    doctorName: "",
    date: "", 
    time: "", 
    reason: "" 
  };
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    const fetchDoctors = async () => {
      await fetch("http://localhost:5000/doctors")
      .then(res => res.json())
      // .then(data => console.log(data.doctors))

      .then(data => setDoctors(data.doctors))
      // .then(data => console.log(data))
    };
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Add validation to ensure user exists
    if (!user || !user._id) {
      alert("Please login to book an appointment");
      navigate("/login");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/users/book-appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          userId: user._id,
          userName: user.name,
          status: "Pending",
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Appointment booked successfully!");
        setFormData(emptyForm);   // clears inputs without refresh

        // navigate("/dashboard");
      } else {
        alert(data.message || "Failed to book appointment. Please try again.");
        console.error("Error response:", data);
      }
    } catch (error) {
      console.error("Booking error:", error);
      alert("Error booking appointment.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 px-4">
      <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6 text-blue-600">
          Book an Appointment
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Doctor ID */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              <FaUserMd className="inline mr-2 text-blue-500" />
              Doctor Name
            </label>
            <select
              name="doctorName"
              value={formData.doctorName}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Doctor</option>
              {doctors.map((d) => (
                // console.log(d.name)
                <option key={d._id} value={d.name}>
                  {d.name} ({d.specialty})
                </option>
              ))}
            </select>

            {/* <input
              type="text"
              name="doctorName"
              value={formData.doctorName}
              onChange={handleChange}
              placeholder="Enter Doctor Name"
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            /> */}
          </div>

          {/* Date */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              <FaCalendarAlt className="inline mr-2 text-blue-500" />
              Date
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Time */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              <FaClock className="inline mr-2 text-blue-500" />
              Time
            </label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Reason */}
          <div>
            <label className="block font-medium mb-1 text-gray-700">
              <FaNotesMedical className="inline mr-2 text-blue-500" />
              Reason
            </label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              placeholder="Brief reason for appointment"
              className="w-full border rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              required
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded-lg text-white font-semibold ${
              loading
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Booking..." : "Book Appointment"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;
