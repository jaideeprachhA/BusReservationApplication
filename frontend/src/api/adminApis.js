import AxiosInstance from "./AxiosInstance";
//Admin login API
export const adminLogin=(loginData)=>{
    return AxiosInstance.post('/auth/admin/login', loginData);
}

//Get route by ID API
export const getRouteById = (routeId) =>
  AxiosInstance.get(`/admin/routes/${routeId}`);

// Get all routes API
export const getAllRoutes = () =>
  AxiosInstance.get("/admin/routes/all");

// Add new route API
export const addRoute = (data) =>
  AxiosInstance.post("/admin/routes/add", data);

// Delete route API
export const deleteRoute = (routeId) =>
  AxiosInstance.delete(`/admin/routes/delete/${routeId}`);

//update route API
export const updateRoute = (routeId, data) =>
  AxiosInstance.put(`/admin/routes/update/${routeId}`, data);

//get all buses API
export const getAllBuses = () =>
  AxiosInstance.get("/admin/buses/all");

//add new bus API
export const addBus = (data) =>
  AxiosInstance.post("/admin/buses/add", data);

//delete bus API
export const deleteBus = (busId) =>
  AxiosInstance.delete(`/admin/buses/delete/${busId}`);

//get bus by ID API
export const getBusById = (busId) =>
  AxiosInstance.get(`/admin/buses/${busId}`);

//update bus by Id API
export const updateBus = (busId, data) =>
  AxiosInstance.put(`/admin/buses/update/${busId}`, data);
