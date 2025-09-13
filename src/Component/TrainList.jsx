import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ClockLoader } from "react-spinners";

const TrainList = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState({ from: "", to: "", date: "" });
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false); // for API calls
  const [pageLoading, setPageLoading] = useState(true); // for 4-sec page loader
  const [error, setError] = useState("");

  // 👇 Page loader (4 sec on mount)
  useEffect(() => {
    const timer = setTimeout(() => setPageLoading(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e) =>
    setSearch({ ...search, [e.target.name]: e.target.value });

  const handleSearch = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await axios.get(
        `http://localhost:8080/trains/search?from=${search.from}&to=${search.to}&date=${search.date}`
      );
      setTrains(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch trains");
    } finally {
      setLoading(false);
    }
  };

  const handleClassClick = (train, cls) => {
   if (!(cls.displayStatus || cls.availability)) return;

  const bookingStatus = `${cls.displayStatus}/${cls.class}/${Math.floor(Math.random() * 10)}`;
  const pnr =
    "2204" + Math.floor(Math.random() * 100000).toString().padStart(6, "0");

  // Determine status: WL if displayStatus contains "WL", else CNF
   const status = cls.displayStatus.includes("WL") ? "WL" : "CNF";
 console.log(status);
  const bookingData = {
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    from: train.from.name || train.from.code,
    to: train.to.name || train.to.code,
    coach: cls.class,
    availability: bookingStatus,
    cost: cls.fare,
    pnr: pnr,
    distance: train.distanceKm,
    arrival: train.arrival,
    departure: train.departure,
    date: search.date,
    bookingSta: bookingStatus,
    available: cls.displayStatus,
    x: status // <-- added field
  };
console.log(search.date);
    navigate(`/Irctc/bookTicket/checkTrain/book/${train.trainNumber}/${cls.class}`, {
      state: { bookingData },
    });
  };

  // 👇 Show loader for first 4 seconds
  if (pageLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <ClockLoader  size={80} />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto min-h-screen">
      <h1 className="text-green-800 text-4xl border-b-2 font-serif my-10">
        Book Your Ticket
      </h1>

      {/* Search Form */}
      <div className="border border-orange-700 rounded-2xl p-6 mb-6">
        <h2 className="text-2xl font-bold mb-4 text-orange-700">Search Trains</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {["from", "to", "date"].map((field) => (
            <input
              key={field}
              type="text"
              name={field}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={search[field]}
              onChange={handleChange}
              className="border border-orange-700 text-black p-2 rounded-lg"
            />
          ))}
          <button
            onClick={handleSearch}
            className="bg-orange-700 text-white px-5 py-2 rounded-xl hover:bg-orange-800 transition"
          >
            Search
          </button>
        </div>
      </div>

      {/* Loader during search */}
      {loading && (
        <div className="flex justify-center items-center my-6">
          <ClockLoader color="#f97316" size={50} />
        </div>
      )}
      {error && <p className="text-red-600 text-lg">{error}</p>}

      {/* Train List */}
      <div className="space-y-8">
        {trains.length === 0 && !loading && !error && (
          <p className="text-orange-700 text-lg">No trains found</p>
        )}

        {trains.map((train, idx) => (
          <div
            key={idx}
            className="border border-orange-700 rounded-2xl overflow-hidden"
          >
            <div className=" text-black p-6">
              <h3 className="text-2xl font-bold">
                {train.trainName} ({train.trainNumber})
              </h3>
              <p className="text-lg my-2">
                <span className="font-semibold">From:</span> {train.from.name} ({train.from.code}) &nbsp;
                <span className="font-semibold">To:</span> {train.to.name} ({train.to.code})
              </p>
              <p className="text-lg">
                <span className="font-semibold">Departure:</span> {train.departure} &nbsp;
                <span className="font-semibold">Arrival:</span> {train.arrival}
              </p>
              <p className="text-lg">
                <span className="font-semibold">Duration:</span> {train.duration} &nbsp;
                <span className="font-semibold">Distance:</span> {train.distanceKm} km
              </p>
              <p className="text-lg">
                <span className="font-semibold bg-white text-black px-2 rounded">
                  Running Days:
                </span>{" "}
                {train.runningDays}
              </p>
            </div>

            {/* Fare & Seat Availability */}
            <div className="bg-orange-100 text-black p-6">
              <h3 className="text-2xl font-bold mb-4 text-center bg-green-700 text-white py-2 rounded-xl">
                Fare & Availability
              </h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {train.classAvailability.map((cls, i) => {
                  const isAvailable = cls.displayStatus || cls.availability;
                  return (
                    <div
                      key={i}
                      className={`border border-green-500 rounded-lg p-4 flex flex-col items-center w-36 text-center ${
                        isAvailable
                          ? "bg-white text-black cursor-pointer hover:bg-green-200"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                      onClick={() => handleClassClick(train, cls)}
                    >
                      <span className="font-semibold text-lg">{cls.class}</span>
                      <span className="text-2xl font-bold mt-2">₹{cls.fare}</span>
                      <span
                        className={`mt-1 ${isAvailable ? "text-green-600" : "text-red-600"}`}
                      >
                        {isAvailable || "N/A"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrainList;
