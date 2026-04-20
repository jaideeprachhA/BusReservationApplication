import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  }

  return (
    <AppBar
      position="sticky"
      sx={{
        top: 0,
        backgroundColor: "#D84E55",
        px: 2,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <DirectionsBusIcon fontSize="large" />
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            Bus Reservation
          </Typography>
        </Box>
        {/* Right */}
        <Box sx={{ display: "flex", gap: 2 }}>

          {/* Admin view after login */}
          {role === "ADMIN" && (
            <>
              <Typography sx={{ alignSelf: "center", fontWeight: "bold" }}>
                Admin Panel
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "white",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "white",
                    color: "#D84E55",
                  },
                }}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>

          )}          {/* User view after login */}
          {role === "USER" && (
            <>
              <Button color="inherit" onClick={() => navigate("/user/dashboard")}>
                Dashboard
              </Button>
              <Button color="inherit" onClick={() => navigate("/about")}>
                About Us
              </Button>
              <Button color="inherit" onClick={() => navigate("/contact")}>
                Contact Us
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "white",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "white",
                    color: "#D84E55",
                  },
                }}
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          )}          {/* Default view before login */}
          {!role && (
            <>
              <Button color="inherit" onClick={() => navigate("/about")}>
                About Us
              </Button>
              <Button color="inherit" onClick={() => navigate("/contact")}>
                Contact Us
              </Button>
              <Button color="inherit" onClick={() => navigate("/admin-login")}>
                Admin Login
              </Button>
              <Button color="inherit" onClick={() => navigate("/user-login")}>
                User Login
              </Button>
              <Button
                variant="outlined"
                sx={{
                  borderColor: "white",
                  color: "white",
                  "&:hover": {
                    backgroundColor: "white",
                    color: "#D84E55",
                  },
                }}
                onClick={() => navigate("/user-register")}
              >
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;