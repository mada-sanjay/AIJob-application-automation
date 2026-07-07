import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import JobCard from "../components/JobCard";

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState("All");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await api.get("/jobs/match");
      if (Array.isArray(res.data)) {
        setJobs(res.data);
      } else {
        throw new Error("Unexpected response from matched jobs");
      }
    } catch (error) {
      try {
        const fallback = await api.get("/jobs");
        if (Array.isArray(fallback.data)) {
          setJobs(
            fallback.data.map((job) => ({
              ...job,
              matchCount: job.matchCount || 0,
              matchPercentage: job.matchPercentage || 0,
            }))
          );
        } else {
          setError("Unable to load jobs from the server.");
        }
      } catch (fallbackError) {
        setError("Unable to load jobs from the server.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (id) => {
    try {
      await api.patch(`/jobs/${id}/apply`);
      setJobs((prevJobs) =>
        prevJobs.map((job) =>
          job._id === id ? { ...job, status: "Applied" } : job
        )
      );
      await loadJobs();
    } catch (error) {
      setError("Failed to apply for job. Please try again.");
    }
  };
  const filteredJobs =
  filter === "All"
    ? jobs
    : jobs.filter((job) =>
        job.title.toLowerCase().includes(filter.toLowerCase())
      );

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          <StatsCard
            title="Total Jobs"
            value={jobs.length}
          />

          <StatsCard
            title="Matched Jobs"
              value={jobs.filter((j) => j.matchCount > 0).length}
          />

          <StatsCard
            title="Applied Jobs"
            value={jobs.filter((j) => j.status === "Applied").length}
          />
        </div>

        <div
  style={{
    marginBottom: "20px",
    display: "flex",
    gap: "10px",
  }}
>
  <button onClick={() => setFilter("All")}>
    All
  </button>

  <button onClick={() => setFilter("React")}>
    React
  </button>

  <button onClick={() => setFilter("Java")}>
    Java
  </button>

  <button onClick={() => setFilter("Data")}>
    Data Analyst
  </button>
</div>

        <h2>Available Jobs</h2>

        {loading ? (
          <p>Loading jobs...</p>
        ) : error ? (
          <p>{error}</p>
        ) : filteredJobs.length === 0 ? (
          <p>No jobs available.</p>
        ) : (
          filteredJobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onApply={handleApply}
            />
          ))
        )}
      </div>
    </>
  );
}

export default Dashboard;
