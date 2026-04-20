import React, { useState } from "react";
import {
  TextField,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

const BusSearch = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState(null);

  const handleSearch = () => {
    console.log("Search Data:", { from, to, date });
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mt: -6 }}>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        Search Buses
      </Typography>

      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        alignItems="center"
      >
        <TextField
          label="From"
          fullWidth
          value={from}
          onChange={(e) => setFrom(e.target.value)}
        />

        <TextField
          label="To"
          fullWidth
          value={to}
          onChange={(e) => setTo(e.target.value)}
        />

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label="Journey Date"
            value={date}
            onChange={(newValue) => setDate(newValue)}
            slotProps={{ textField: { fullWidth: true } }}
          />
        </LocalizationProvider>

        <Button
          variant="contained"
          size="large"
          sx={{
            height: "56px",
            px: 4,
            fontWeight: "bold",
          }}
          onClick={handleSearch}
        >
          Search
        </Button>
      </Stack>
    </Paper>
  );
};

export default BusSearch;
