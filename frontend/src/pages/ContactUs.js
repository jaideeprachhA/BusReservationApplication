import {
  Box,
  Typography,
  TextField,
  Button,
  Container,
  Paper,
} from "@mui/material";

const ContactUs = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", mb: 2, color: "#d32f2f" }}
        >
          Contact Us
        </Typography>

        <Typography variant="body1" sx={{ mb: 3, color: "text.secondary" }}>
          Need help with bookings, cancellations, or payments?  
          Our support team is here to help you 24/7.
        </Typography>

        {/* Support Info */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="body1">
            📧 <strong>Email:</strong> support@busbooking.com
          </Typography>
          <Typography variant="body1">
            📞 <strong>Customer Care:</strong> +91 98765 43210
          </Typography>
          <Typography variant="body1">
            🕒 <strong>Working Hours:</strong> 24 x 7
          </Typography>
        </Box>

        {/* Contact Form */}
        <Box component="form">
          <TextField
            fullWidth
            label="Full Name"
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Email Address"
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Message"
            multiline
            rows={4}
            margin="normal"
            required
          />

          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 3,
              backgroundColor: "#d32f2f",
              "&:hover": { backgroundColor: "#b71c1c" },
              borderRadius: 2,
              py: 1.2,
              fontWeight: "bold",
            }}
          >
            Submit
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default ContactUs;