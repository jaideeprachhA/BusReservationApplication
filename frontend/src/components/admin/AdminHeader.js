import { AppBar, Toolbar, Typography } from "@mui/material";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";

const AdminHeader = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#333" }}>
      <Toolbar>
        <DirectionsBusIcon sx={{ mr: 1 }} />
        <Typography variant="h6">
          Admin Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default AdminHeader;
