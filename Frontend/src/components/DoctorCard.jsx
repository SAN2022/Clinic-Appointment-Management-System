import { FaPhoneAlt } from "react-icons/fa";

export default function DoctorCard({ doctor }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-blue-700">{doctor.name}</h3>
      <p className="text-gray-600">{doctor.specialization}</p>
      <p className="text-sm text-gray-500 mt-2">
        <strong>Available:</strong> {doctor.availableDays.join(", ")}
      </p>
      <div className="flex items-center mt-2 text-gray-700">
        <FaPhoneAlt className="mr-2 text-blue-600" /> {doctor.contact}
      </div>
    </div>
  );
}
