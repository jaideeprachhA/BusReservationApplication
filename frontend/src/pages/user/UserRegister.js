import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { userRegister } from "../../api/userApis";

const UserRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    userName: "",
    password: "",
    firstName: "",
    lastName: "",
    contact: "",
    email: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    setError("");

    try {
      const response = await userRegister(formData);
      console.log("Registration successful:", response.data);

      alert("User registration successful ✅");
      navigate("/user-login");
    } catch (err) {
      setError("Registration failed. Please check your details.");

      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);

      setTimeout(() => setError(""), 2000);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#F5F5F5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper elevation={4} sx={{ p: 4, width: 450 }}>
        <Typography
          variant="h5"
          fontWeight="bold"
          textAlign="center"
          color="primary"
          gutterBottom
        >
          User Registration
        </Typography>

        <TextField
          label="Username"
          name="userName"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="Password"
          name="password"
          type="password"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="First Name"
          name="firstName"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="Last Name"
          name="lastName"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="Contact"
          name="contact"
          fullWidth
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="Email"
          name="email"
          type="email"
          fullWidth
          margin="normal"
          onChange={handleChange}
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
          onClick={handleRegister}
        >
          Register
        </Button>
      </Paper>
    </Box>
  );
};

export default UserRegister;