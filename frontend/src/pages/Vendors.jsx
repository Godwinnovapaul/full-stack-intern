import React, { useState, useEffect } from "react";
import axios from "axios";

const allowedDomains = "http://localhost:5000";

const api = axios.create({
  baseURL: allowedDomains,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const url = new URL(config.url, config.baseURL);

  if (url.origin !== allowedDomains) {
    throw new Error("Request to unallowed domain");
  }

  return config;
});

export const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [editId, setEditId] = useState(null);
  const [vendorName, setVendorName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [category, setCategory] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState("");

  // Get all vendors
  const getVendors = async () => {
    try {
      const response = await api.get("/api/vendors");
      setVendors(response.data);
    } catch (error) {
      console.error("Error fetching vendors:", error);
    }
  };

  useEffect(() => {
    getVendors();
  }, []);

  // Add or Update vendor
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        const response = await api.put(`/api/vendors/${editId}`, {
          vendorName,
          email,
          category,
          phone,
          location,
          price: Number(price),
        });

        setVendors(
          vendors.map((vendor) =>
            vendor._id === editId ? response.data.vendor : vendor
          )
        );
        setEditId(null);
      } else {
        const response = await api.post("/api/vendors/add", {
          vendorName,
          email,
          password,
          category,
          phone,
          location,
          price: Number(price),
        });

        setVendors([...vendors, response.data.vendor]);
      }

      setVendorName("");
      setEmail("");
      setPassword("");
      setCategory("");
      setPhone("");
      setLocation("");
      setPrice("");
    } catch (error) {
      console.error("Error saving vendor:", error);
    }
  };

  // Delete vendor
  const deleteVendor = async (vendorId) => {
    try {
      await api.delete(`/api/vendors/${vendorId}`);
      setVendors(vendors.filter((vendor) => vendor._id !== vendorId));
    } catch (error) {
      console.error("Error deleting vendor:", error);
    }
  };

  return (
    <div className="p-2 text-sm text-black">
      <h1 className="text-base font-medium mb-1">Event Vendor Booking System</h1>
      <h2 className="text-sm font-medium mb-2">
        {editId ? "Update Vendor" : "Add Vendor"}
      </h2>

      <form onSubmit={handleSubmit} className="flex flex-col items-start gap-1.5 mb-4">
        <input
          type="text"
          placeholder="Enter Vendor Name"
          value={vendorName}
          onChange={(e) => setVendorName(e.target.value)}
          className="outline-none py-1 text-gray-700 placeholder-gray-500"
          required
        />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="outline-none py-1 text-gray-700 placeholder-gray-500"
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="outline-none py-1 text-gray-700 placeholder-gray-500"
        />
        <input
          type="text"
          placeholder="Enter Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="outline-none py-1 text-gray-700 placeholder-gray-500"
          required
        />
        <input
          type="text"
          placeholder="Enter Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="outline-none py-1 text-gray-700 placeholder-gray-500"
          required
        />
        <input
          type="text"
          placeholder="Enter Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="outline-none py-1 text-gray-700 placeholder-gray-500"
          required
        />
        <input
          type="number"
          placeholder="Enter Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="outline-none py-1 text-gray-700 placeholder-gray-500"
          required
        />

        <div className="flex gap-2 mt-1">
          <button
            type="submit"
            className="bg-black text-white px-4 py-1.5 rounded-lg text-sm font-medium cursor-pointer"
          >
            {editId ? "Update Vendor" : "Add Vendor"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setVendorName("");
                setEmail("");
                setCategory("");
                setPhone("");
                setLocation("");
                setPrice("");
              }}
              className="bg-gray-200 text-black px-4 py-1.5 rounded-lg text-sm font-medium cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <hr className="border-gray-200 mb-3" />

      <h2 className="text-sm font-medium mb-2">Vendor List</h2>

      <div className="overflow-x-auto">
        <table className="text-left border-collapse">
          <thead>
            <tr>
              <th className="py-2 pr-8 font-bold">Vendor Name</th>
              <th className="py-2 pr-8 font-bold">Email</th>
              <th className="py-2 pr-8 font-bold">Category</th>
              <th className="py-2 pr-8 font-bold">Phone</th>
              <th className="py-2 pr-8 font-bold">Location</th>
              <th className="py-2 pr-8 font-bold">Price</th>
              <th className="py-2 font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((vendor) => (
              <tr key={vendor._id}>
                <td className="py-2.5 pr-8">{vendor.vendorName}</td>
                <td className="py-2.5 pr-8">{vendor.email}</td>
                <td className="py-2.5 pr-8">{vendor.category}</td>
                <td className="py-2.5 pr-8">{vendor.phone}</td>
                <td className="py-2.5 pr-8">{vendor.location}</td>
                <td className="py-2.5 pr-8">₹{vendor.price}</td>
                <td className="py-2.5 flex gap-2">
                  <button
                    onClick={() => {
                      setEditId(vendor._id);
                      setVendorName(vendor.vendorName);
                      setEmail(vendor.email);
                      setCategory(vendor.category);
                      setPhone(vendor.phone);
                      setLocation(vendor.location);
                      setPrice(vendor.price);
                    }}
                    className="bg-black text-white px-3 py-1 rounded-lg text-xs font-medium cursor-pointer"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteVendor(vendor._id)}
                    className="bg-black text-white px-3 py-1 rounded-lg text-xs font-medium cursor-pointer"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Vendors;
