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
  TableRow
} from "@mui/material";
import { useEffect, useState } from "react";
import { addRoute, getAllRoutes } from "../../api/adminApis";
import AdminSidebar from "./AdminSidebar";
import { updateRoute } from "../../api/adminApis";
import { deleteRoute } from "../../api/adminApis";

const ManageRoutes = () => {
  const [routes, setRoutes] = useState([]);
  const [routeFrom, setRouteFrom] = useState("");
  const [routeTo, setRouteTo] = useState("");
  const [distance, setDistance] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [editRouteId, setEditRouteId] = useState(null);

  const loadRoutes = async () => {
    const res = await getAllRoutes();
    setRoutes(res.data);
  };
  
  const handleSubmit = async () => {
    if (isEdit) {
      await updateRoute(editRouteId, {
        routeFrom,
        routeTo,
        distance,
      });
      setIsEdit(false);
      setEditRouteId(null);
    } else {
      await addRoute({ routeFrom, routeTo, distance });
    }

    setRouteFrom("");
    setRouteTo("");
    setDistance("");
    loadRoutes();
  };

  const handleDeleteRoute = async (routeId) => {
    await deleteRoute(routeId);
    loadRoutes();
  };

  const handleEditClick = (route) => {
    setRouteFrom(route.routeFrom);
    setRouteTo(route.routeTo);
    setDistance(route.distance);
    setEditRouteId(route.routeId);
    setIsEdit(true);
  };

  useEffect(() => {
    loadRoutes();
  }, []);

  return (
    <Box display="flex">
      {/* Sidebar */}
      <AdminSidebar />

      <Box flex={1} p={3}>
        <Typography variant="h5" mb={2}>
          Manage Routes
        </Typography>

        <Paper sx={{ p: 2, mb: 3 }}>
          <TextField
            label="From"
            value={routeFrom}
            onChange={e => setRouteFrom(e.target.value)}
            sx={{ mr: 2 }}
          />
          <TextField
            label="To"
            value={routeTo}
            onChange={e => setRouteTo(e.target.value)}
            sx={{ mr: 2 }}
          />
          <TextField
            label="Distance"
            value={distance}
            onChange={e => setDistance(e.target.value)}
            sx={{ mr: 2 }}
          />
          <Button
            variant="contained"
            sx={{ background: "#d84e55" }}
            onClick={handleSubmit}
          >
            {isEdit ? "Update Route" : "Add Route"}
          </Button>
        </Paper>

        <Table>
          <TableHead>
            <TableRow
              sx={{
                backgroundColor: "#d84e55", // RedBus red
              }}
            >
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                ID
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                From
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                To
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Distance (KM)
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {routes.map((route) => (
              <TableRow
                key={route.routeId}
                hover
                sx={{
                  "&:hover": {
                    backgroundColor: "#fff3f3", // light red hover
                  },
                }}
              >
                <TableCell>{route.routeId}</TableCell>
                <TableCell>{route.routeFrom}</TableCell>
                <TableCell>{route.routeTo}</TableCell>
                <TableCell>{route.distance}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1, borderColor: "#d84e55", color: "#d84e55" }}
                    onClick={() => handleEditClick(route)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={() => handleDeleteRoute(route.routeId)}
                  >
                    Delete
                  </Button>
                </TableCell>

              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};

export default ManageRoutes;
