import { Box, List, ListItem, ListItemText } from "@mui/material";
import { useNavigate } from "react-router-dom";

const AdminSidebar = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: 220,
        height: "100vh",
        backgroundColor: "#f5f5f5",
        borderRight: "1px solid #ddd",
        p: 2
      }}
    >
      <List>
        <ListItem button onClick={() => navigate("/admin/dashboard")}>
          <ListItemText primary="Dashboard" />
        </ListItem>

        <ListItem button onClick={() => navigate("/admin/routes")}>
          <ListItemText primary="Manage Routes" />
        </ListItem>

        <ListItem button onClick={() => navigate("/admin/buses")}>
          <ListItemText primary="Manage Buses" />
        </ListItem>

        <ListItem button>
          <ListItemText primary="View Bookings" />
        </ListItem>

      </List>
    </Box>
  );
};

export default AdminSidebar;
