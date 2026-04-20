import React from "react";
import { Box, Grid, Paper, Typography } from "@mui/material";
import AdminHeader from "../../components/admin/AdminHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { getAllUsers } from "../../api/userApis";
import { getAllBuses } from "../../api/adminApis";
import { getAllRoutes } from "../../api/adminApis";

const StatCard = ({ title, value }) => (
  <Paper elevation={3} sx={{ p: 3 }}>
    <Typography variant="h6">{title}</Typography>
    <Typography variant="h4" sx={{ color: "#d84e55", mt: 1 }}>
      {value}
    </Typography>
  </Paper>
);

const AdminDashboard = () => {
  // const role = localStorage.getItem("role");
  const [totalUsers, setTotalUsers] = React.useState(0);
  const [totalBuses, setTotalBuses] = React.useState(0);
  const [totalRoutes, setTotalRoutes] = React.useState(0);

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const usersResponse = await getAllUsers();
        setTotalUsers(usersResponse.data.length);
        const busesResponse = await getAllBuses();
        setTotalBuses(busesResponse.data.length);
        const routesResponse = await getAllRoutes();  
        setTotalRoutes(routesResponse.data.length);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <>
      <AdminHeader />

      <Box display="flex">
        <AdminSidebar />

        <Box p={3} flexGrow={1}>
          <Typography variant="h5" mb={3}>
            Welcome, {localStorage.getItem("adminUsername")} 👋
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={3}>
              <StatCard title="Total Buses" value={totalBuses} />
            </Grid>

            <Grid item xs={12} md={3}>
              <StatCard title="Total Routes" value={totalRoutes} />
            </Grid>

            <Grid item xs={12} md={3}>
              <StatCard title="Bookings Today" value="120" />
            </Grid>

            <Grid item xs={12} md={3}>
              <StatCard title="Users" value={totalUsers} />
            </Grid>
          </Grid>
        </Box>
      </Box>
    </>
  );
};

export default AdminDashboard;