import React, { useState } from "react";

function AdminDashboard({ jobs, applications, onAddJob }) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if(title && desc) {
      onAddJob({ title, description: desc });
      setTitle(""); setDesc("");
    }
  };

  return (
    <div className="container">
      <h1>Admin Control Center</h1>
      <div className="dashboard">
        {/* Form to Post Job */}
        <div className="card">
          <h3>Post New Opportunity</h3>
          <form onSubmit={handleSubmit}>
            <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Job Title" required />
            <textarea value={desc} onChange={(e)=>setDesc(e.target.value)} placeholder="Description" required />
            <button type="submit">Post Job</button>
          </form>
        </div>

        {/* View Applications */}
        <div className="card">
          <h3>Received Applications ({applications.length})</h3>
          <div style={{textAlign: 'left', marginTop: '10px'}}>
            {applications.map(app => (
              <p key={app.id}><b>{app.studentName}</b> applied for <b>{app.jobTitle}</b></p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
export default AdminDashboard;