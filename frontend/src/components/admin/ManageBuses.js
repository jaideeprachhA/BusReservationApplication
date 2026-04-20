import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  MenuItem,
  TableContainer
} from "@mui/material";
import { useEffect, useState } from "react";
import { addBus, deleteBus, getAllBuses, getAllRoutes } from "../../api/adminApis";
import AdminSidebar from "./AdminSidebar";
import { updateBus } from "../../api/adminApis";

const ManageBuses = () => {
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);

  const [busName, setBusName] = useState("");
  const [driverName, setDriverName] = useState("");
  const [busType, setBusType] = useState("");
  const [routeId, setRouteId] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [departureTime, setDepartureTime] = useState("");
  const [seats, setSeats] = useState("");
  const [price, setPrice] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editBusId, setEditBusId] = useState(null);

  const loadData = async () => {
    const busRes = await getAllBuses();
    const routeRes = await getAllRoutes();
    setBuses(busRes.data);
    setRoutes(routeRes.data);
  };

  const handleSubmit = async () => {
    if (isEdit) {
      await updateBus(editBusId, {
        busName,
        driverName,
        busType,
        arrivalTime,
        departureTime,
        seats,
        price,
        route: { routeId }
      });
      setIsEdit(false);
      setEditBusId(null);
    } else {
      await addBus({
        busName,
        driverName,
        busType,
        arrivalTime,
        departureTime,
        seats,
        availableSeats: seats,
        price,
        route: { routeId }
      });
    }
    setBusName("");
    setDriverName("");
    setBusType("");
    setArrivalTime("");
    setDepartureTime("");
    setSeats("");
    setPrice("");
    setRouteId("");
    loadData();
  };

  const handleEditClick = (bus) => {
    setBusName(bus.busName);
    setDriverName(bus.driverName);
    setBusType(bus.busType);
    setArrivalTime(bus.arrivalTime);
    setDepartureTime(bus.departureTime);
    setSeats(bus.seats);
    setPrice(bus.price);
    setRouteId(bus.route?.routeId);
    setEditBusId(bus.busId);
    setIsEdit(true);
  };

  //   const handleAddBus = async () => {
  //   if (
  //     !busName || !driverName || !busType ||
  //     !arrivalTime || !departureTime ||
  //     !seats || !price || !routeId
  //   ) {
  //     alert("All fields are mandatory");
  //     return;
  //   }

  //   await addBus({
  //     busName,
  //     driverName,
  //     busType,
  //     arrivalTime,
  //     departureTime,
  //     seats,
  //     availableSeats: seats,
  //     price,
  //     route: { routeId }
  //   });
  //    setBusName("");
  //   setDriverName("");
  //   setBusType("");
  //   setArrivalTime("");
  //   setDepartureTime("");
  //   setSeats("");
  //   setPrice("");
  //   setRouteId("");

  //   loadData();
  // };

  const handleDelete = async (id) => {
    await deleteBus(id);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <Box display="flex">
      {/* Sidebar */}
      <AdminSidebar />
      <Box flex={1} p={3}>
        <Typography variant="h5" mb={2}>Manage Buses</Typography>
        <Paper sx={{ p: 2, mb: 3 }}>
          <Box display="flex" flexWrap="wrap" gap={2}>

            <TextField
              label="Bus Name"
              required
              value={busName}
              onChange={e => setBusName(e.target.value)}
            />

            <TextField
              label="Driver Name"
              required
              value={driverName}
              onChange={e => setDriverName(e.target.value)}
            />

            <TextField
              label="Bus Type"
              required
              select
              value={busType}
              onChange={e => setBusType(e.target.value)}
              sx={{ width: 200 }}
            >
              <MenuItem value="AC">AC</MenuItem>
              <MenuItem value="Non-AC">Non-AC</MenuItem>
              <MenuItem value="Sleeper">Sleeper</MenuItem>
              <MenuItem value="Semi-Sleeper">Semi-Sleeper</MenuItem>
            </TextField>

            <TextField
              label="Departure Time"
              type="time"
              required
              InputLabelProps={{ shrink: true }}
              value={departureTime}
              onChange={e => setDepartureTime(e.target.value)}
            />

            <TextField
              label="Arrival Time"
              type="time"
              required
              InputLabelProps={{ shrink: true }}
              value={arrivalTime}
              onChange={e => setArrivalTime(e.target.value)}
            />

            <TextField
              label="Total Seats"
              type="number"
              required
              value={seats}
              onChange={e => setSeats(e.target.value)}
            />

            <TextField
              label="Price (₹)"
              type="number"
              required
              value={price}
              onChange={e => setPrice(e.target.value)}
            />

            <TextField
              select
              label="Route"
              required
              value={routeId}
              onChange={e => setRouteId(e.target.value)}
              sx={{ width: 250 }}
            >
              {routes.map(r => (
                <MenuItem key={r.routeId} value={r.routeId}>
                  {r.routeFrom} → {r.routeTo}
                </MenuItem>
              ))}
            </TextField>

            <Button
              variant="contained"
              sx={{ background: "#d84e55", height: 56 }}
              onClick={handleSubmit}
            >
              {isEdit ? "Update Bus" : "Add Bus"}
            </Button>

          </Box>
        </Paper>
        <TableContainer
          component={Paper}
          sx={{
            width: "100%",
            overflowX: "hidden",
          }}
        >
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: "#d84e55" }}>
                {[
                  "ID",
                  "Bus Name",
                  "Driver",
                  "Type",
                  "Route",
                  "Arrival",
                  "Departure",
                  "Seats",
                  "Available",
                  "Price",
                  "Action",
                ].map((head) => (
                  <TableCell
                    key={head}
                    align="center"
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: "13px",
                      padding: "8px",
                    }}
                  >
                    {head}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {buses.map(bus => (
                <TableRow key={bus.busId}>
                  <TableCell>{bus.busId}</TableCell>
                  <TableCell>{bus.busName}</TableCell>
                  <TableCell>{bus.driverName}</TableCell>
                  <TableCell>{bus.busType}</TableCell>
                  <TableCell>{bus.route?.routeFrom} → {bus.route?.routeTo}</TableCell>
                  <TableCell>{bus.arrivalTime}</TableCell>
                  <TableCell>{bus.departureTime}</TableCell>
                  <TableCell>{bus.seats}</TableCell>
                  <TableCell>₹{bus.price}</TableCell>
                  <TableCell>{bus.availableSeats}</TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      color="error" onClick={() => handleDelete(bus.busId)}>
                      Delete
                    </Button>
                    <Button
                      variant="outlined"
                      color="primary"
                      onClick={() => handleEditClick(bus)}
                    >
                      Update
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default ManageBuses;