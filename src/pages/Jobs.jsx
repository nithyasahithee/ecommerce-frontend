import React from "react";
import JobCard from "../components/JobCard";

const jobs = [
  { title: "Library Assistant", description: "Help manage books and assist students." },
  { title: "Lab Assistant", description: "Assist in chemistry labs and maintain equipment." },
  { title: "IT Support", description: "Help with campus network and hardware issues." }
];

function Jobs() {
  return (
    <div className="container">
      <h1>Available Opportunities</h1>
      <div className="dashboard">
        {jobs.map((job, index) => (
          <JobCard key={index} job={job} />
        ))}
      </div>
    </div>
  );
}

export default Jobs;