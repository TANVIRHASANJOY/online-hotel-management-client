import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">HotelBooking</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/book">Book Now</Link>   {/* ✅ updated to /book */}
      </div>
    </nav>
  );
}
