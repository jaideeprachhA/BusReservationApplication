import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../../api/adminApis";

const AdminLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");

    try {
      const response = await adminLogin({
        username: username.trim(),
        password: password.trim(),
      });

      console.log("Admin login success:", response.data);

      // Store admin data in localStorage
      localStorage.setItem("admin", JSON.stringify(response.data));
      localStorage.setItem("role", "ADMIN");
      localStorage.setItem("adminUsername", response.data.adminUsername);

      navigate("/admin/dashboard");
    } catch (err) {
      setError("Invalid admin credentials");
      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);
    }
  };

  return (
    <div>
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#F5F5F5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper elevation={4} sx={{ p: 4, width: 400 }}>
        <Typography
          variant="h5"
          fontWeight="bold"
          textAlign="center"
          gutterBottom
          color="primary"
        >
          Admin Login
        </Typography>

        <TextField
          label="Username"
          fullWidth
          margin="normal"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <Typography color="error" variant="body2" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}

        <Button
          variant="contained"
          fullWidth
          size="large"
          sx={{ mt: 3, fontWeight: "bold" }}
          onClick={handleLogin}
        >
          Login
        </Button>
      </Paper>
    </Box>
    </div>
  );
};

export default AdminLogin;
