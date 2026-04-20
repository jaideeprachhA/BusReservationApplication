import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Seat.css";
import { bookSeats } from "../../api/userApis";

const SeatLayout = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const bus = state?.bus;

  const totalSeats = 40;
  const seatsPerRow = 4; // 2 + aisle + 2
  const rows = totalSeats / seatsPerRow;

  const bookedSeats = [2, 5, 9, 18];
  const [selectedSeats, setSelectedSeats] = useState([]);

  if (!bus) return <h3>No Bus Selected</h3>;

  const handleSeatClick = (seatNo) => {
    if (bookedSeats.includes(seatNo)) return;

    setSelectedSeats((prev) =>
      prev.includes(seatNo)
        ? prev.filter((s) => s !== seatNo)
        : [...prev, seatNo]
    );
  };

  const handleBooking = async () => {
    try {
      const response = await bookSeats(
        bus.busId,
        selectedSeats.length
      );

      alert("Booking Successful ✅");
      navigate("/payment", { state: { reservation: response.data } });
    } catch (error) {
      alert("Booking failed ❌");
    }
  };

  let seatNumber = 1;

  return (
    <div className="seat-container">
        <h2>{bus.busName}</h2>
      <h2>Seat Layout – Bus {bus.busNumber}</h2>

      {/* Driver */}
      <div className="driver">🧑‍✈️ Driver {bus.driverName}</div>

      <div className="bus-layout">
        {[...Array(rows)].map((_, rowIndex) => (
          <div className="seat-row" key={rowIndex}>
            {[1, 2].map(() => {
              const seatNo = seatNumber++;
              return (
                <button
                  key={seatNo}
                  className={`seat ${
                    bookedSeats.includes(seatNo)
                      ? "booked"
                      : selectedSeats.includes(seatNo)
                      ? "selected"
                      : ""
                  }`}
                  disabled={bookedSeats.includes(seatNo)}
                  onClick={() => handleSeatClick(seatNo)}
                >
                  {seatNo}
                </button>
              );
            })}

            <div className="aisle" />

            {[1, 2].map(() => {
              const seatNo = seatNumber++;
              return (
                <button
                  key={seatNo}
                  className={`seat ${
                    bookedSeats.includes(seatNo)
                      ? "booked"
                      : selectedSeats.includes(seatNo)
                      ? "selected"
                      : ""
                  }`}
                  disabled={bookedSeats.includes(seatNo)}
                  onClick={() => handleSeatClick(seatNo)}
                >
                  {seatNo}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="legend">
        <span><span className="box available" /> Available</span>
        <span><span className="box selected" /> Selected</span>
        <span><span className="box booked" /> Booked</span>
      </div>

      <h3>Selected Seats: {selectedSeats.join(", ") || "None"}</h3>

      <button
        className="book-btn"
        disabled={selectedSeats.length === 0}
        onClick={handleBooking}
      >
        Proceed to Book
      </button>
    </div>
  );
};

export default SeatLayout;
