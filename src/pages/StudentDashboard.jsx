import React from "react";
import HoursTracker from "../components/HoursTracker";

function StudentDashboard({ applications }) {
  return (
    <div className="container">
      <h1>Student Portal</h1>
      <div className="dashboard">
        <div className="card">
          <h3>My Applications</h3>
          {applications.length > 0 ? (
            applications.map(app => (
              <p key={app.id} style={{margin: '5px 0'}}>
                {app.jobTitle} - <span style={{color: '#2b9348'}}>{app.status}</span>
              </p>
            ))
          ) : <p>No applications yet.</p>}
        </div>
        
        <div className="card">
          <HoursTracker />
        </div>
      </div>
    </div>
  );
}
export default StudentDashboard;