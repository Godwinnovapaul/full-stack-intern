import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const res = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password },
        { withCredentials: true }
      );
      setMessage(res.data.message || "Login successful");
    } catch (error) {
      setMessage(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="p-2 text-sm text-black">
      <h2 className="text-base font-medium mb-3">Vendor Login</h2>

      <form onSubmit={handleLogin} className="flex flex-wrap items-center gap-6">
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
          required
        />
        <button
          type="submit"
          className="bg-black text-white px-4 py-1.5 rounded-lg text-sm font-medium cursor-pointer"
        >
          Login
        </button>
      </form>

      {message && (
        <p className="text-xs mt-3 text-gray-700">{message}</p>
      )}
    </div>
  );
}

export { Login };
export default Login;
