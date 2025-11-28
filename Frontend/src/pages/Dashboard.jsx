import { Link } from "react-router-dom";
import Appointments from "./Appointments";

export default function Dashboard() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Dashboard Overview</h2>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
        <Link to={'/book'} className="text-white">Book Appointment</Link>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <h3 className="text-gray-500">Total Doctors</h3>
          <p className="text-3xl font-bold text-blue-600">3</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <h3 className="text-gray-500">Total Patients</h3>
          <p className="text-3xl font-bold text-green-600">2</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow text-center">
          <h3 className="text-gray-500">Appointments Today</h3>
          <p className="text-3xl font-bold text-yellow-600">5</p>
        </div>
      </div>

      <div>
        <Appointments/>
      </div>
    </div>
  );
}
