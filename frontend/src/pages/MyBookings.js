import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Typography,
} from "@mui/material";
import { getUserReservations, cancelBooking } from "../api/userApis";
const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  // TEMP: replace later with logged-in user ID
  const userId = 2;

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await getUserReservations(userId);
      setBookings(response.data);
    } catch (error) {
      console.error("Failed to load bookings");
    }
  };

  const handleCancel = async (reservationId) => {
    const confirm = window.confirm("Cancel this booking?");
    if (!confirm) return;

    try {
      await cancelBooking(reservationId);
      alert("Booking cancelled ❌");
      fetchBookings(); // refresh list
    } catch (error) {
      alert("Cancellation failed");
    }
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
      <Typography variant="h5" align="center" sx={{ p: 2 }}>
        My Bookings
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Bus</TableCell>
            <TableCell>Route</TableCell>
            <TableCell>Seats</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {bookings.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                No bookings found
              </TableCell>
            </TableRow>
          ) : (
            bookings.map((booking) => (
              <TableRow key={booking.reservationId}>
                <TableCell>{booking.bus.busName}</TableCell>
                <TableCell>
                  {booking.bus.route.routeFrom} →{" "}
                  {booking.bus.route.routeTo}
                </TableCell>
                <TableCell>{booking.seatsRequested}</TableCell>
                <TableCell>{booking.reservationStatus}</TableCell>
                <TableCell>{booking.reservationDate}</TableCell>
                <TableCell>
                  {booking.reservationStatus === "CONFIRMED" && (
                    <Button
                      color="error"
                      variant="outlined"
                      onClick={() =>
                        handleCancel(booking.reservationId)
                      }
                    >
                      Cancel
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default MyBookings;
