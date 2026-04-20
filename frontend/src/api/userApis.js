import AxiosInstance from "./AxiosInstance";
//User registration API
export const userRegister = (userData)=>{
    return AxiosInstance.post('/user/register', userData);
}

//User login API
export const userLogin = (loginData)=>{
    return AxiosInstance.post('/auth/user/login', loginData,
    { withCredentials: true });
}

//get All users API
export const getAllUsers = () =>
  AxiosInstance.get("/user/all");

// Search buses API
// export const searchBuses = (routeFrom, routeTo) => {
//   return AxiosInstance.get(
//     `/user/buses/search?routeFrom=${routeFrom}&routeTo=${routeTo}`
//   );
// };

export const searchBuses = (routeFrom, routeTo, journeyDate) => {
  return AxiosInstance.get(
    `/user/buses/search`,
    {
      params: {
        routeFrom: routeFrom,
        routeTo: routeTo,
        journeyDate: journeyDate
      },
      withCredentials: true
    }
  );
}
//Bus reservation API
export const bookSeats = (busId, seats) => {
  return AxiosInstance.post(
    "/user/reservations/book",
    null,
    {
      params: {
        busId: busId,
        seats: seats
      },
      withCredentials: true
    }
  );
};

//get user reservations API
export const getUserReservations = (userId) => {
  return AxiosInstance.get(`/reservations/user/${userId}`, { withCredentials: true });
};

//cancel booking API
export const cancelBooking = (reservationId) => {
  return AxiosInstance.delete(`/user/reservations/cancel/${reservationId}`, { withCredentials: true });
};