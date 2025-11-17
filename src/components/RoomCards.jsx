import { useState } from "react";
import { useNavigate } from "react-router-dom";

import delux from "../assets/image/download (1).jpeg";
import suitImage from "../assets/image/download.jpeg";
import standard from "../assets/image/download (2).jpeg";
import executive from "../assets/image/images.jpeg";
import familySuite from "../assets/image/images (1).jpeg";
import presidential from "../assets/image/images (2).jpeg";

import vehicle1 from "../assets/image/vehicle1.jpeg";
import vehicle2 from "../assets/image/vehicle2.jpeg";
import vehicle3 from "../assets/image/vehicle3.jpeg";

import hall1 from "../assets/image/hall1.jpeg";
import hall2 from "../assets/image/hall2.jpeg";
import hall3 from "../assets/image/hall3.jpeg";

export default function Cards() {
  const navigate = useNavigate();

  const items = [
    // Hotel Rooms
    { id: 1, category: "Hotel", name: "Deluxe Room", image: delux, price: 120 },
    { id: 2, category: "Hotel", name: "Suite", image: suitImage, price: 250 },
    { id: 3, category: "Hotel", name: "Standard Room", image: standard, price: 90 },
    { id: 4, category: "Hotel", name: "Executive Room", image: executive, price: 180 },
    { id: 5, category: "Hotel", name: "Family Suite", image: familySuite, price: 300 },
    { id: 6, category: "Hotel", name: "Presidential Suite", image: presidential, price: 500 },

    // Vehicles
    { id: 7, category: "Vehicle", name: "Luxury Car", image: vehicle1, price: 50 },
    { id: 8, category: "Vehicle", name: "SUV Car", image: vehicle2, price: 70 },
    { id: 9, category: "Vehicle", name: "Tourist Bus", image: vehicle3, price: 100 },

    // Conference Halls
    { id: 10, category: "Conference", name: "Grand Hall A", image: hall1, price: 200 },
    { id: 11, category: "Conference", name: "Royal Hall B", image: hall2, price: 300 },
    { id: 12, category: "Conference", name: "Elite Meeting Hall", image: hall3, price: 250 },
  ];

  const [selectedItems, setSelectedItems] = useState([]);

  const toggleSelect = (item) => {
    const exists = selectedItems.find((i) => i.id === item.id);
    if (exists) {
      setSelectedItems(selectedItems.filter((i) => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const totalAmount = selectedItems.reduce((sum, i) => sum + i.price, 0);

  const handleBookSelected = () => {
    if (selectedItems.length === 0) {
      alert("Please select at least one item to book.");
      return;
    }
    navigate("/booking", { state: { selectedItems, totalAmount } });
  };

  return (
    <div className="p-8 bg-gray-100">
      <h3 className="text-3xl font-bold text-center mb-10">Our Services</h3>

      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const isSelected = selectedItems.find((i) => i.id === item.id);
          return (
            <div
              key={item.id}
              className={`bg-white rounded-lg shadow-lg overflow-hidden flex flex-col transform hover:scale-105 transition duration-300 ${
                isSelected ? "border-4 border-green-500" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-5 flex flex-col flex-grow">
                <h4 className="text-xl font-semibold mb-2">{item.name}</h4>
                <p className="text-green-600 font-bold mb-1">${item.price}</p>
                <p className="text-gray-600 mb-4 flex-grow">{item.category}</p>
                <button
                  onClick={() => toggleSelect(item)}
                  className={`mt-auto ${
                    isSelected
                      ? "bg-red-500 hover:bg-red-600"
                      : "bg-green-600 hover:bg-green-700"
                  } text-white font-bold py-2 px-4 rounded transition`}
                >
                  {isSelected ? "Remove" : "Select"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total & Book Selected */}
      <div className="mt-8 text-center">
        <p className="text-xl font-bold mb-3">
          Total Selected: {selectedItems.length} | Amount: ${totalAmount}
        </p>
        <button
          onClick={handleBookSelected}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded"
        >
          Book Selected
        </button>
      </div>
    </div>
  );
}
