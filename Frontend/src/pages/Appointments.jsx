import AppointmentForm from "../components/AppointmentForm";
import AppointmentList from "../components/AppointmentList";

export default function Appointments() {
  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-semibold mb-4">Appointments</h2>
      {/* <AppointmentForm /> */}
      <AppointmentList />
    </div>
  );
}
