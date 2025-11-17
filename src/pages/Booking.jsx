import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

export default function BookingForm() {
  const location = useLocation();
  const selectedItems = location.state?.selectedItems || [];

  // Initialize bookings with arrival, checkout, and subtotal
  const initialBookings = selectedItems.map(item => ({
    ...item,
    arrival: "",
    checkout: "",
    subtotal: item.price,
    days: 1
  }));

  const [bookings, setBookings] = useState(initialBookings);
  const [totalAmount, setTotalAmount] = useState(
    selectedItems.reduce((sum, i) => sum + i.price, 0)
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: 1,
    paymentMethod: "",
    transactionId: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle date change and calculate subtotal
  const handleDateChange = (id, field, value) => {
    setBookings(prev =>
      prev.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };

          // Calculate number of days
          if (updatedItem.arrival && updatedItem.checkout) {
            const arrivalDate = new Date(updatedItem.arrival);
            const checkoutDate = new Date(updatedItem.checkout);
            const diffTime = checkoutDate - arrivalDate;
            const diffDays = diffTime > 0 ? Math.ceil(diffTime / (1000 * 60 * 60 * 24)) : 1;
            updatedItem.days = diffDays;
            updatedItem.subtotal = updatedItem.price * diffDays;
          }

          return updatedItem;
        }
        return item;
      })
    );
  };

  // Recalculate total whenever bookings change
  useEffect(() => {
    const newTotal = bookings.reduce((sum, item) => sum + item.subtotal, 0);
    setTotalAmount(newTotal);
  }, [bookings]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      ["bkash", "nagad", "bank"].includes(formData.paymentMethod) &&
      !formData.transactionId
    ) {
      alert("Please enter your transaction ID");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/bookings", {
        customerInfo: formData,
        bookings,
        totalAmount,
      });

      if (response.data.success) {
        alert(`Booking Successful! Payment: $${totalAmount}`);
        window.location.reload();
      } else {
        alert("Booking Failed!");
      }
    } catch (err) {
      console.error(err);
      alert("Booking Failed!");
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">Confirm Your Booking</h2>

      <div className="mb-6">
        <h3 className="font-bold mb-2">Selected Items</h3>
        {bookings.map(item => (
          <div key={item.id} className="border p-3 rounded mb-3">
            <div className="flex justify-between mb-2">
              <span>{item.category} - {item.name}</span>
              <span className="font-bold">${item.price} per day</span>
            </div>
            <div className="flex gap-3 mb-2">
              <input
                type="date"
                value={item.arrival}
                onChange={(e) => handleDateChange(item.id, "arrival", e.target.value)}
                className="w-1/2 p-2 border rounded"
                aria-label="Arrival Date"
              />
              <input
                type="date"
                value={item.checkout}
                onChange={(e) => handleDateChange(item.id, "checkout", e.target.value)}
                className="w-1/2 p-2 border rounded"
                aria-label="Check-Out Date"
              />
            </div>
            <p className="text-right font-bold">
              Subtotal ({item.days} day{item.days > 1 ? "s" : ""}): ${item.subtotal}
            </p>
          </div>
        ))}
        <p className="text-right font-bold mt-3 text-lg">
          Total Amount: ${totalAmount}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full p-3 border rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full p-3 border rounded"
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full p-3 border rounded"
        />
        <input
          type="number"
          name="guests"
          placeholder="Number of Guests"
          value={formData.guests}
          min="1"
          onChange={handleChange}
          className="w-full p-3 border rounded"
        />

        <select
          name="paymentMethod"
          value={formData.paymentMethod}
          onChange={handleChange}
          className="w-full p-3 border rounded mt-2"
          required
        >
          <option value="">Select Payment Method</option>
          <option value="bkash">Bkash</option>
          <option value="nagad">Nagad</option>
          <option value="bank">Bank Transfer</option>
          <option value="cash">Cash on Arrival</option>
        </select>

        {["bkash", "nagad", "bank"].includes(formData.paymentMethod) && (
          <input
            type="text"
            name="transactionId"
            placeholder="Transaction ID (from your payment)"
            value={formData.transactionId}
            onChange={handleChange}
            className="w-full p-3 border rounded"
            required
          />
        )}

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded mt-2"
        >
          Confirm Booking & Pay ${totalAmount}
        </button>
      </form>
    </div>
  );
}
