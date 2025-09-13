import React from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-900 via-blue-700 to-orange-500 text-white">
      
      {/* Hero Section */}
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-md">
          Welcome to Railways-IRCTC 🚆
        </h1>
        <p className="text-lg text-gray-100">
          Book your train tickets, check PNR, track live trains and stations —
          all in one place!
        </p>
      </div>

      {/* Tabs / Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl px-4">
        <button
          onClick={() => navigate("/Irctc/bookTicket/checkTrain")}
          className="bg-white text-blue-900 font-semibold py-6 rounded-xl shadow-lg hover:scale-105 transform transition duration-300 text-xl"
        >
          🎟 Book Ticket
        </button>
         
        <button
          onClick={() => navigate("/live-train")}
          className="bg-white text-blue-900 font-semibold py-6 rounded-xl shadow-lg hover:scale-105 transform transition duration-300 text-xl"
        >
          🚂 Live Train
        </button>
        <button
          onClick={() => navigate("/live-station")}
          className="bg-white text-blue-900 font-semibold py-6 rounded-xl shadow-lg hover:scale-105 transform transition duration-300 text-xl"
        >
          🏙 Live Station
        </button>
      </div>

      {/* Footer */}
      <footer className="mt-16 text-sm text-gray-200">
        © 2025 Priyanshu – Built for project purposes only
      </footer>
    </div>
  );
};

export default HomePage;
