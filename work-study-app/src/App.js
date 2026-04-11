import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Jobs from "./pages/Jobs";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";

import Login from "./pages/Login";

<Route path="/login" element={<Login />} />

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        {/* Sidebar */}
        <div className="sidebar">
          <h2>Work Study</h2>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/jobs">Jobs</Link></li>
            <li><Link to="/student">Student</Link></li>
            <li><Link to="/admin">Admin</Link></li>
          </ul>
        </div>

        {/* Main */}
        <div className="main">
          <div className="topbar">
            <h3>Dashboard</h3>
          </div>

          <div className="content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/jobs" element={<Jobs />} />
              <Route path="/student" element={<StudentDashboard />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </div>
        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;