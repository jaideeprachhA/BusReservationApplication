import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Payment = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const reservation = state?.reservation;

  if (!reservation) {
    return <h3>No reservation found</h3>;
  }

  const handlePayment = async () => {
    try {
      const response = await axios.post(
        "http://localhost:8082/api/user/reservations/payment",
        {},
        { withCredentials: true }
      );

      alert(response.data + " ✅");
      navigate("/booking-success", { state: { reservation } });

    } catch (error) {
      alert("Payment Failed ❌");
    }
  };

  return (
    <div className="payment-container">
      <h2>Payment Page</h2>

      <p><b>Reservation ID:</b> {reservation.reservationId}</p>
      <p><b>Status:</b> {reservation.reservationStatus}</p>
      <p><b>Seats Booked:</b> {reservation.seatsRequested}</p>

      <button className="pay-btn" onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
};

export default Payment;