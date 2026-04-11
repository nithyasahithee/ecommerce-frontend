import React from "react";

function JobCard({ job }) {
  return (
    <div className="card">
      <h3 style={{fontSize: '20px'}}>{job.title}</h3>
      <p style={{color: '#666'}}>{job.description}</p>
      <button>Apply Now</button>
    </div>
  );
}
export default JobCard;