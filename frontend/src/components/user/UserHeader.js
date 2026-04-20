import React from 'react'
import { Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'

const UserHeader = () => {
  const navigate = useNavigate();
  return (
    <div style={{ background: "#333", padding: 15, color: "white" }}>
      <h3>User Panel</h3>
      <Button color="inherit" onClick={() => navigate("/user/bookings")}>
        My Bookings
      </Button>
    </div>
  )
}

export default UserHeader
