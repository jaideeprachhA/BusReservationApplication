import React from 'react';
import { Box, Typography, Container } from "@mui/material";
// import BusSearch from '../components/bus/BusSearch';
import UserBusSearch from '../components/bus/UserBusSearch';

const HomePage = () => {
  return (
    <>
      {/* Banner Section */}
      <Box sx={{ backgroundColor: "#F5F5F5", py: 8 }}>
        <Container maxWidth="md">
          <Typography variant="h4" fontWeight="bold" gutterBottom>
            Book Bus Tickets Easily 🚍
          </Typography>

          <Typography color="text.secondary">
            Compare prices, select seats and book your journey in minutes.
          </Typography>
        </Container>
      </Box>

      {/* Search Section */}
      <Container maxWidth="md">
        <UserBusSearch />
        {/* <BusSearch /> */}
      </Container>
    </>
  );
}

export default HomePage