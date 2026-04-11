import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>Work Study Platform</h2>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/jobs">Jobs</Link></li>
        <li><Link to="/student">Dashboard</Link></li>
        <li><Link to="/admin">Login</Link></li>
      </ul>
    </nav>

  );
}
export default Navbar;