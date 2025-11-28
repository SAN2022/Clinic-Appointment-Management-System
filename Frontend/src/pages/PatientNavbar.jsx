import { FaUserMd, FaCalendarAlt, FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function PatientNavbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-bold">Clinic Manager</h1>
      <div className="flex gap-4">
        <Link to="/login" className="flex items-center gap-1 hover:text-gray-200"><FaUserMd /> Book an Appointment</Link>
        <Link to="/" className="flex items-center gap-1 hover:text-gray-200"><FaHome /> Your Appointments</Link>
        {/* <Link to="/login" className="flex items-center gap-1 hover:text-gray-200"><FaUserMd /> Doctor Login</Link> */}
        {/* <Link to="/appointments" className="flex items-center gap-1 hover:text-gray-200"><FaCalendarAlt /> Appointments</Link> */}
        {/* <Link to="/doctors" className="flex items-center gap-1 hover:text-gray-200"><FaUserMd /> Doctors</Link> */}
      </div>
    </nav>
  );
}