import React, { useState } from "react";
import axios from "axios";

const allowedDomains = "https://jsonplaceholder.typicode.com";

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
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [id, setid] = useState("");

  // Update vendor
  const updatevendor = async (vendorId) => {
    try {
      const targetId = vendorId || id;
      const response = await api.put(`/users/${targetId}`, {
        id: targetId,
        name: name,
        email: email,
      });

      setVendors(
        vendors.map((vendor) =>
          vendor.id === Number(targetId) ? response.data : vendor
        )
      );
    } catch (error) {
      console.error("Error updating vendor:", error);
    }
  };

  // Get vendors
  const getvendors = async () => {
    try {
      const response = await api.get("/users");
      setVendors(response.data);
    } catch (error) {
      console.error("Error fetching vendors:", error);
    }
  };

  // Add vendor
  const addvendor = async () => {
    try {
      const response = await api.post("/users", {
        name: name,
        email: email,
      });

      setVendors([...vendors, response.data]);

      setid("");
      setname("");
      setemail("");
    } catch (error) {
      console.error("Error adding vendor:", error);
    }
  };

  return (
    <div>
      <p className="font-bold p-2">Vendors data</p>

      <button className="font-bold p-2" onClick={getvendors}>
        Get Vendors
      </button>

      <br />

      <input
        className="border p-2 m-2"
        type="number"
        placeholder="Enter vendor ID"
        value={id}
        onChange={(e) => setid(e.target.value)}
      />

      <input
        className="border p-2 m-2"
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setname(e.target.value)}
      />

      <input
        className="border p-2 m-2"
        type="text"
        placeholder="Enter service / email"
        value={email}
        onChange={(e) => setemail(e.target.value)}
      />

      <button className="font-bold p-2" onClick={addvendor}>
        Add Vendor
      </button>

      <button className="font-bold p-2" onClick={() => updatevendor(id)}>
        Update Vendor
      </button>

      <ul className="flex flex-col gap-4 p-5 bg-gray-100">
        {vendors.map((vendor, index) => (
          <li key={index}>
            {vendor.id} - {vendor.name} - {vendor.email}
            <br />
            <button
              className="font-bold p-2"
              onClick={() => {
                setname(vendor.name);
                setemail(vendor.email);
                setid(vendor.id);
              }}
            >
              Edit
            </button>
            <button
              className="font-bold p-4"
              onClick={() => {
                updatevendor(vendor.id);
              }}
            >
              Update
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Vendors;
