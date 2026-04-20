import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { userLogin } from "../../api/userApis";

const UserLogin = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    try {
      const response = await userLogin({
        username,
        password,
      });

      console.log("Login successful:", response.data);
      alert("User login successful ✅");
      localStorage.setItem("user", JSON.stringify(response.data));
      localStorage.setItem("role", "USER");

      navigate("/user/dashboard");
    } catch (err) {
      setError("Login failed. Please check your credentials.");

      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);

      setTimeout(() => setError(""), 2000);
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
          color="primary"
          gutterBottom
        >
          User Login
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

        <Typography
          variant="body2"
          textAlign="center"
          sx={{ mt: 2 }}
        >
          Don’t have an account?{" "}
          <span
            style={{ color: "#d32f2f", cursor: "pointer" }}
            onClick={() => navigate("/user-register")}
          >
            Register
          </span>
        </Typography>
      </Paper>
    </Box>
     </div>
  );
};

export default UserLogin;
