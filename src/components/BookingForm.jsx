import { useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

export default function BookingForm() {
  const location = useLocation();
  const selectedItems = location.state?.selectedItems || []; // items selected from cards
  const totalAmount = selectedItems.reduce((sum, i) => sum + i.price, 0);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    paymentMethod: "",
    transactionId: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
        bookings: selectedItems,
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

      {/* Show Selected Items */}
      <div className="mb-6">
        <h3 className="font-bold mb-2">Selected Items</h3>
        <ul className="space-y-2">
          {selectedItems.map((item) => (
            <li
              key={item.id}
              className="border p-3 rounded flex justify-between items-center"
            >
              <span>
                {item.category} - {item.name}
              </span>
              <span className="font-bold">${item.price}</span>
            </li>
          ))}
        </ul>
        <p className="text-right font-bold mt-3 text-lg">
          Total Amount: ${totalAmount}
        </p>
      </div>

      {/* Personal Info & Payment */}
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
            placeholder="Transaction ID"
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
