import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Grid
} from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchBuses } from "../../api/userApis";

const UserBusSearch = () => {
  const navigate = useNavigate();
  const [routeFrom, setRouteFrom] = useState("");
  const [routeTo, setRouteTo] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const [buses, setBuses] = useState([]);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!routeFrom || !routeTo || !journeyDate) {
      setError("Please enter source, destination, and journey date");
      return;
    }

    try {
      const response = await searchBuses(routeFrom, routeTo, journeyDate);
      setBuses(response.data);
      if (response.data.length === 0) {
        setError("No buses available on this route");
      } else {
        setBuses(response.data);
      }
      setError("");
    } catch (err) {
      setBuses([]);
      setError("No buses found for selected route");
    }
  };

  return (
    <>
      {/* <UserHeader /> */}

      {/* Search Panel */}
      <Paper
        elevation={4}
        sx={{
          maxWidth: 900,
          mx: "auto",
          mt: 4,
          p: 3
        }}
      >
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="From"
              placeholder="Hyderabad"
              value={routeFrom}
              onChange={(e) => setRouteFrom(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              label="To"
              placeholder="Bangalore"
              value={routeTo}
              onChange={(e) => setRouteTo(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <TextField
              fullWidth
              type="date"
              label="Journey Date"
              InputLabelProps={{ shrink: true }}
              value={journeyDate}
              onChange={(e) => setJourneyDate(e.target.value)}
            />
          </Grid>

          <Grid item xs={12} md={1}>
            <Button
              fullWidth
              sx={{
                height: "56px",
                backgroundColor: "#d84e55"
              }}
              variant="contained"
              onClick={handleSearch}
            >
              Search
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Error */}
      {error && (
        <Typography align="center" color="error" mt={2}>
          {error}
        </Typography>
      )}

      {/* Results */}
      <Box maxWidth={900} mx="auto" mt={4}>
        {buses.map((bus) => (
          <Paper key={bus.busId} sx={{ p: 2, mb: 2 }}>
            <Grid container alignItems="center">
              <Grid item xs={12} md={3}>
                <Typography variant="h6">{bus.busName}</Typography>
                <Typography variant="body2">{bus.busType}</Typography>
              </Grid>

              <Grid item xs={12} md={3}>
                <Typography>
                  {bus.departureTime} → {bus.arrivalTime}
                </Typography>
              </Grid>

              <Grid item xs={12} md={2}>
                <Typography>
                  Seats: {bus.availableSeats}
                </Typography>
              </Grid>

              <Grid item xs={12} md={2}>
                <Typography
                  variant="h6"
                  sx={{ color: "#d84e55" }}
                >
                  ₹{bus.price}
                </Typography>
              </Grid>

              <Grid item xs={12} md={2}>
                {bus.availableSeats > 0 ? (
                <Button
                  variant="outlined"
                  sx={{ borderColor: "#d84e55", color: "#d84e55" }}
                  onClick={() => navigate("/user/seats", { state: { bus, journeyDate } })}
                >
                  View Seats
                </Button>
                ) : (
                  <Typography color="error">Sold Out</Typography>
                )}
              </Grid>
            </Grid>
          </Paper>
        ))}
      </Box>
    </>
  );
};

export default UserBusSearch;
