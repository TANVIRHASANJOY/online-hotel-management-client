import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import RoomCards from "./components/RoomCards";  // ✅ import RoomCards
import Booking from "./pages/Booking";
import BookingSuccess from "./pages/BookingSuccess";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<RoomCards />} />      {/* ✅ card selection page */}
          <Route path="/booking" element={<Booking />} />
          <Route path="/success" element={<BookingSuccess />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
