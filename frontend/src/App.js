import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import AdminLogin from "./pages/admin/AdminLogin";
import UserRegister from "./pages/user/UserRegister";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageRoutes from "./components/admin/ManageRoutes";
import ManageBuses from "./components/admin/ManageBuses";
import UserLogin from "./pages/user/UserLogin";
import UserDashboard from "./pages/user/UserDashboard";
import SeatLayout from "./components/seat/SeatLayout";
import Payment from "./pages/Payment";
import BookingSuccess from "./pages/BookingSuccess";
import MyBookings from "./pages/MyBookings";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import AdminProtectedRoute from "./pages/AdminProtectedRoute";
import UserProtectedRoute from "./pages/UserProtectedRoute";


//Things to be done in App.js
//1. Protect Admin and User Dashboard routes
//2. Bus update functionality API integration in ManageBuses component by Admin
function App() {
  return (
    <BrowserRouter>

      {/* HEADER ALWAYS VISIBLE */}
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* <Route path="/user-login" element={<UserLogin />} /> */}
        <Route
          path="/user-login"
          element={
            <UserProtectedRoute>
              <UserLogin />
            </UserProtectedRoute>
          }
        />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/user-register" element={<UserRegister />} />
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />        <Route path="/admin/routes" element={<ManageRoutes />} />
        <Route path="/admin/buses" element={<ManageBuses />} />
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/seats" element={<SeatLayout />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
        <Route path="/user/bookings" element={<MyBookings />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
