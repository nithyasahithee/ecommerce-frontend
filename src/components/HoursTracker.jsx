import React, { useState } from "react";

function HoursTracker() {
  const [hours, setHours] = useState("");

  const handleSubmit = () => {
    alert(`Hours submitted: ${hours}`);
  };

  return (
    <div>
      <h3>Track Work Hours</h3>
      <input
        type="number"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
        placeholder="Enter hours"
      />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default HoursTracker;