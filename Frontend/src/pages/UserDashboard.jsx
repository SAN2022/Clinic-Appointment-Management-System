export default function UserDashboard(){
    console.log('Hi user')
    return (
        <>
            <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <h1 className="text-lg font-bold">Clinic Manager</h1>
            <div className="flex gap-4">
                {/* <Link to="/login" className="flex items-center gap-1 hover:text-gray-200"><FaUserMd /> Patient Login</Link> */}
                <Link to="/" className="flex items-center gap-1 hover:text-gray-200"><FaHome /> Dashboard</Link>
                <Link to="/appointments" className="flex items-center gap-1 hover:text-gray-200"><FaCalendarAlt /> Appointments</Link>
                <Link to="/doctors" className="flex items-center gap-1 hover:text-gray-200"><FaUserMd /> Doctors</Link>
            </div>
            </nav>
        </>
    )
}