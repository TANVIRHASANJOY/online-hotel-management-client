import { Link } from "react-router-dom";

export default function BookingSuccess() {
  return (
    <div className="bg-gradient-to-r from-blue-200 via-purple-100 to-pink-200 min-h-screen flex flex-col justify-center items-center">
      <h2 className="text-3xl font-bold mb-4">Booking Successful!</h2>
      <p className="mb-4">Thank you for booking with us.</p>
      <Link to="/" className="bg-blue-600 text-white px-4 py-2 rounded">Go to Home</Link>
    </div>
  );
}
