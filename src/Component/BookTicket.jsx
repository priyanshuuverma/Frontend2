import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const BookTicket = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  const { bookingData } = location.state || {};
  const [passengers, setPassengers] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", gender: "", seat: "" });

  if (!bookingData) {
    return (
      <div className="text-center mt-10 text-red-500">
        No booking data found!
      </div>
    );
  }

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add passenger
  const addPassenger = () => {
    if (!form.name || !form.age || !form.gender) {
      alert("Please fill all required fields!");
      return;
    }

    // Generate unique final PNR per passenger (PNR + seat)
    const finalPnr = `${bookingData.x || "NA"}/${bookingData.pnr}/${bookingData.coach}/${Math.floor(Math.random() * 100)}/${form.seat || "NA"}`;
 console.log(finalPnr);
    setPassengers([...passengers, { ...form, finalPnr }]);
    setForm({ name: "", age: "", gender: "", seat: "" }); // reset form
  };

  // Submit booking
  const handleSubmit = () => {
    if (passengers.length === 0) {
      alert("Please add at least one passenger!");
      return;
    }
   

    navigate("/Irctc/bookTicket/checkTrain/book/ConfirmationPage", {
      state: { bookingData, passengers },
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6 text-black">
      <h1 className="text-3xl font-bold text-center text-gray-800">
        Train Booking Summary
      </h1>

      {/* Train Info */}
      <div className="bg-white border-2 p-6 rounded-xl shadow-md space-y-4">
        <div className="flex justify-between">
          <span className="font-semibold">Train Name:</span>
          <span>{bookingData.trainName}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Train Number:</span>
          <span>{bookingData.trainNumber}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">From:</span>
          <span>{bookingData.from}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">To:</span>
          <span>{bookingData.to}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Coach/Class:</span>
          <span>{bookingData.coach}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Availability:</span>
          <span>{bookingData.availability}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Cost:</span>
          <span>₹{bookingData.cost}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">Date of Journey:</span>
          <span>{bookingData.date}</span>
        </div>
        <div className="flex justify-between">
          <span className="font-semibold">PNR:</span>
          <span>{bookingData.pnr}</span>
        </div>
      </div>

      {/* Passenger Form */}
      <div className="bg-white border-2 p-6 rounded-xl shadow-md space-y-4">
        <h2 className="text-xl font-bold mb-4">Passenger Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          />
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          >
            <option value="">Select Gender</option>
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="O">Other</option>
          </select>
          <select
            name="seat"
            value={form.seat}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          >
            <option value="">Seat Preference</option>
            <option value="Lower Berth">LowerBerth</option>
            <option value="Upper Berth">UpperBerth</option>
            <option value="Side Lower">SideLower</option>
            <option value="Side Upper">SideUpper</option>
            <option value="Window">Window</option>
            <option value="Aisle">Aisle</option>
            <option value="No Preference">No Preference</option>
          </select>
        </div>
        <button
          onClick={addPassenger}
          className="bg-green-700 text-white px-4 py-2 rounded-lg hover:bg-green-800 transition"
        >
          Add Passenger
        </button>
      </div>

      {/* Added Passengers List */}
      {passengers.length > 0 && (
        <div className="bg-white border-2 p-6 rounded-xl shadow-md space-y-2">
          <h2 className="text-lg font-bold">Passenger List</h2>
          <ul className="list-disc pl-5">
            {passengers.map((p, idx) => (
              <li key={idx}>
                {p.name} ({p.age}, {p.gender}) - Seat: {p.seat || "N/A"} - PNR: {p.finalPnr}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Confirm Button */}
      <div className="text-center">
        <button
          onClick={handleSubmit}
          className="bg-orange-700 text-white px-6 py-2 rounded-lg hover:bg-orange-800 transition"
        >
          Proceed to Confirmation
        </button>
      </div>
    </div>
  );
};

export default BookTicket;
