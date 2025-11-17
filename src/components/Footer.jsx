export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 to-purple-700 text-white p-4 text-center mt-4">
      &copy; {new Date().getFullYear()} HotelBooking. All rights reserved.
    </footer>
  );
}
