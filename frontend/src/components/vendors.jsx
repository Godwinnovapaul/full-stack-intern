import React, { useEffect, useState } from "react";

import {
  getVendors,
  addVendor,
  updateVendor,
  deleteVendor,
} from "../services/VendorApi";

function Vendors() {
  const [vendors, setVendors] = useState([]);

  const [form, setForm] = useState({
    vendorName: "",
    email: "",
    category: "",
    phone: "",
    location: "",
    price: "",
  });

  const [editId, setEditId] = useState(null);

  // Get vendors
  const loadVendors = async () => {
    try {
      const response = await getVendors();
      setVendors(response.data);
    } catch (error) {
      console.log("Error loading vendors:", error);
    }
  };

  useEffect(() => {
    loadVendors();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add or update vendor
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await updateVendor(editId, form);
        alert("Vendor updated successfully!");
        setEditId(null);
      } else {
        await addVendor(form);
        alert("Vendor added successfully!");
      }

      setForm({
        vendorName: "",
        email: "",
        category: "",
        phone: "",
        location: "",
        price: "",
      });

      loadVendors();
    } catch (error) {
      alert("Something went wrong!");
      console.log(error);
    }
  };

  // Edit vendor
  const handleEdit = (vendor) => {
    setForm({
      vendorName: vendor.vendorName,
      email: vendor.email,
      category: vendor.category,
      phone: vendor.phone,
      location: vendor.location,
      price: vendor.price,
    });

    setEditId(vendor._id);
  };

  // Delete vendor
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this vendor?")) {
      try {
        await deleteVendor(id);
        alert("Vendor deleted successfully!");
        loadVendors();
      } catch (error) {
        alert("Unable to delete vendor");
        console.log(error);
      }
    }
  };

  return (
    <div className="vendor-container">
      <h1>Event Vendor Booking System</h1>

      <h2>{editId ? "Update Vendor" : "Add New Vendor"}</h2>

      <form onSubmit={handleSubmit} className="vendor-form">
        <input
          type="text"
          name="vendorName"
          placeholder="Enter Vendor Name"
          value={form.vendorName}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Enter Category"
          value={form.category}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="Enter Phone Number"
          value={form.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="location"
          placeholder="Enter Location"
          value={form.location}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Enter Price"
          value={form.price}
          onChange={handleChange}
          min="0"
          required
        />

        <button type="submit">{editId ? "Update Vendor" : "Add Vendor"}</button>
      </form>

      <h2>Available Vendors</h2>

      <div className="vendor-list">
        {vendors.map((vendor) => (
          <div className="vendor-card" key={vendor._id}>
            <h3>{vendor.vendorName}</h3>

            <p>
              <b>Email:</b> {vendor.email}
            </p>
            <p>
              <b>Category:</b> {vendor.category}
            </p>
            <p>
              <b>Phone:</b> {vendor.phone}
            </p>
            <p>
              <b>Location:</b> {vendor.location}
            </p>
            <p>
              <b>Price:</b> ₹{vendor.price}
            </p>

            <button onClick={() => handleEdit(vendor)}>Edit</button>

            <button onClick={() => handleDelete(vendor._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Vendors;
