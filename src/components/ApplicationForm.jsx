function ApplicationForm() {
  const handleSubmit = (e) => e.preventDefault();
  
  return (
    <div className="card">
      <h3>Apply for Position</h3>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Full Name" />
        <textarea placeholder="Tell us about your skills..." rows="4" />
        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}
export default ApplicationForm;