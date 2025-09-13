import React, { useRef } from "react";
import { useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

const Page = () => {
  const today = new Date();

  const slipRef = useRef();
  const location = useLocation();
  const { bookingData, passengers } = location.state || {};

  if (!bookingData || !passengers) {
    return (
      <div className="text-center mt-10 text-red-500">
        No booking details found!
      </div>
    );
  }

  const handleDownload = async () => {
    const element = slipRef.current;
    const btn = document.getElementById("downloadButton");
    btn.style.display = "none";

    const canvas = await html2canvas(element, { scale: 2, useCORS: true });
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "px", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
    pdf.save("ReservationSlip.pdf");

    btn.style.display = "block";
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div
        ref={slipRef}
        style={{
          backgroundColor: "#ffffff",
          color: "#000000",
          border: "2px solid #000",
          fontFamily: "sans-serif",
          padding: "16px",
        }}
      >
        {/* Header */}
        <div
          className="bg-[url('../src/Resource/SlipLogo.png')] h-40"
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderBottom: "1px solid #000",
            paddingBottom: "8px",
            marginBottom: "12px",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>

        {/* Train & Journey Info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            borderBottom: "1px solid #000",
            paddingBottom: "8px",
            marginBottom: "12px",
            fontSize: "14px",
            textAlign: "center",
          }}
        >
          <div>
            <p style={{ fontWeight: "bold", fontSize: "18px", padding: "4px 0" }}>
              Booked From
            </p>
            <p>{bookingData.from}</p>
            <p>Start Date: {bookingData.date}</p>
          </div>
          <div>
            <p style={{ fontWeight: "bold", fontSize: "18px", margin: "4px 0" }}>
              Boarding At
            </p>
            <p>{bookingData.from}</p>
            <p>Departure: {bookingData.departure}</p>
          </div>
          <div>
            <p style={{ fontWeight: "bold", fontSize: "18px", padding: "4px 0" }}>
              To
            </p>
            <p>{bookingData.to}</p>
            <p>Arrival: {bookingData.arrival}</p>
          </div>
        </div>

        {/* Train Info */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2fr 1fr 1fr 1fr 1fr",
            gap: "16px",
            borderBottom: "1px solid #000",
            paddingBottom: "8px",
            marginBottom: "12px",
            fontSize: "14px",
            textAlign: "center",
          }}
        >
          <div>
            <h3 style={{ fontWeight: "bold" }}>PNR</h3>
            <p>{bookingData.pnr}</p>
          </div>
          <div>
            <h3 style={{ fontWeight: "bold" }}>Train No./Name</h3>
            <p>
              {bookingData.trainNumber} / {bookingData.trainName}
            </p>
          </div>
          <div>
            <h3 style={{ fontWeight: "bold" }}>Class</h3>
            <p>{bookingData.coach}</p>
          </div>
          <div>
            <h3 style={{ fontWeight: "bold" }}>Distance</h3>
            <p>{bookingData.distance} KM</p>
          </div>
          <div>
            <h3 style={{ fontWeight: "bold" }}>Booking Date</h3>
            <p>{bookingData.date}</p>
          </div>
        </div>

        {/* Passenger Details */}
        <div style={{ marginBottom: "12px" }}>
          <h3 style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "8px" }}>
            Passenger Details
          </h3>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ backgroundColor: "#f3f3f3" }}>
                <th style={{ border: "1px solid #000", padding: "4px" }}>#</th>
                <th style={{ border: "1px solid #000", padding: "4px" }}>Name</th>
                <th style={{ border: "1px solid #000", padding: "4px" }}>Age</th>
                <th style={{ border: "1px solid #000", padding: "4px" }}>Gender</th>
                <th style={{ border: "1px solid #000", padding: "4px" }}>Booking Status</th>
                <th style={{ border: "1px solid #000", padding: "4px" }}>Current Status</th>
              </tr>
            </thead>
            <tbody>
              {passengers.map((p, i) => (
                <tr key={i} style={{ textAlign: "center" }}>
                  <td style={{ border: "1px solid #000", padding: "4px" }}>{i + 1}</td>
                  <td style={{ border: "1px solid #000", padding: "4px" }}>{p.name}</td>
                  <td style={{ border: "1px solid #000", padding: "4px" }}>{p.age}</td>
                  <td style={{ border: "1px solid #000", padding: "4px" }}>{p.gender}</td>
                  {/* Use each passenger's unique final PNR */}
                  <td style={{ border: "1px solid #000", padding: "4px" }}>{p.finalPnr}</td>
                  <td style={{ border: "1px solid #000", padding: "4px" }}>{p.finalPnr}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Payment Details */}
        <div style={{ marginBottom: "12px", fontSize: "14px" }}>
          <h3 style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "8px" }}>
            Payment Details
          </h3>
          <p>Ticket Fare: ₹{bookingData.cost * passengers.length}</p>
          <p>IRCTC Conv. Fee: ₹{20* passengers.length}</p>
          <p>Insurance: ₹{30* passengers.length}</p>
          <p style={{ fontWeight: "bold" }}> Total Fair: ₹{Math.floor(Number(bookingData.cost) + 20 + 30)* passengers.length}
</p>
        </div>

        {/* Footer */}
        <div style={{ fontSize: "12px", borderTop: "1px solid #000", paddingTop: "8px", marginTop: "16px" }}>
          <p>* Times may change. Please check from station enquiry / 139 before boarding.</p>
          <p>This ticket is booked on a personal ID. Its resale is an offence under Railway Act, 1989.</p>
          <p style={{ fontWeight: "bold", marginTop: "8px" }}>
            IRCTC OR ITS AFFILIATES NEVER ASK FOR YOUR ATM PIN / OTP / CVV.
          </p>
        </div>
      </div>

      <button
        id="downloadButton"
        onClick={handleDownload}
        style={{
          marginTop: "16px",
          padding: "8px 16px",
          backgroundColor: "#F97316",
          color: "#fff",
          borderRadius: "6px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Download PDF
      </button>
    </div>
  );
};

export default Page;
