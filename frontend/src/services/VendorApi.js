import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/vendors",
});

// Get all vendors
export const getVendors = () => API.get("/");

// Add vendor
export const addVendor = (vendor) => API.post("/add", vendor);

// Update vendor
export const updateVendor = (id, vendor) => API.put(`/${id}`, vendor);

// Delete vendor
export const deleteVendor = (id) => API.delete(`/${id}`);
