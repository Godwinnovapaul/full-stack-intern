import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ErrorBoundary from "./components/ErrorBoundary";
import DashBoard from "./pages/DashBoard";
import Vendors from "./pages/Vendors";
import About from "./pages/About";
import Setting from "./pages/Setting";
import Login from "./pages/Login";
import Crash from "./pages/Crash";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-black font-sans flex flex-col">
        {/* Navbar */}
        <Navbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* Main Layout: Sidebar + Routes */}
        <div className="flex flex-1">
          <Sidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          <main className="flex-1 p-6 overflow-auto">
            <Routes>
              <Route path="/" element={<DashBoard />} />
              <Route path="/dashboard" element={<DashBoard />} />
              <Route path="/vendors" element={<Vendors />} />
              <Route path="/about" element={<About />} />
              <Route path="/setting" element={<Setting />} />
              <Route path="/settings" element={<Setting />} />
              <Route
                path="/login"
                element={
                  <div className="p-8">
                    <Login />
                  </div>
                }
              />
              <Route
                path="/crash"
                element={
                  <ErrorBoundary>
                    <Crash />
                  </ErrorBoundary>
                }
              />
              <Route
                path="/Crash"
                element={
                  <ErrorBoundary>
                    <Crash />
                  </ErrorBoundary>
                }
              />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
