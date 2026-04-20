import { useLocation } from "react-router-dom";

const BookingSuccess = () => {
  const { state } = useLocation();
  const reservation = state?.reservation;

  return (
    <div style={{ textAlign: "center" }}>
      <h2>🎉 Booking Confirmed!</h2>
      <p>Reservation ID: {reservation?.reservationId}</p>
      <p>Enjoy your journey 🚌</p>
    </div>
  );
};

export default BookingSuccess;
