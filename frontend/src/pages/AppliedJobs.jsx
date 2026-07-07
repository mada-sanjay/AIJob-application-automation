import { useEffect, useState } from "react";
import api from "../services/api";
import JobCard from "../components/JobCard";
import Navbar from "../components/Navbar";

function AppliedJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    loadAppliedJobs();
  }, []);

  const loadAppliedJobs = async () => {
    try {
      const res = await api.get("/jobs");

      const appliedJobs = res.data.filter(
        (job) => job.status === "Applied"
      );

      setJobs(appliedJobs);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Applied Jobs</h1>

      {jobs.length === 0 ? (
        <p>No jobs applied yet</p>
      ) : (
        jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))
      )}
    </div>
  );
}

export default AppliedJobs;