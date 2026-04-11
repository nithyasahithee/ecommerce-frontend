import React from "react";

function Home() {
  return (
    <div className="container">
      <div className="hero">
        <h1>Improve Campus Life with <span className="highlight">Work-Study</span></h1>
        <p style={{color: '#666', fontSize: '18px'}}>Connecting student talent to departmental needs.</p>
        <button style={{marginTop: '30px'}}>Get Started</button>
      </div>

      <div className="dashboard">
        <div className="card">
          <h3>85+</h3>
          <p>Jobs Available</p>
        </div>
        <div className="card">
          <h3>4+</h3>
          <p>Active Donors</p>
        </div>
        <div className="card">
          <h3>10+</h3>
          <p>Units Helped</p>
        </div>
      </div>
    </div>
  );
}
export default Home;