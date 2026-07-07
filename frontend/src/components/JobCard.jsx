function JobCard({ job, onApply }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "15px",
        background: "#fff",
      }}
    >
      <h3>{job.title}</h3>

      <p>
        <strong>Company:</strong> {job.company}
      </p>

      <p>
        <strong>Location:</strong> {job.location}
      </p>

      {job.source && (
        <p>
          <strong>Source:</strong> {job.source}
        </p>
      )}

      <p>
        <strong>Status:</strong> {job.status}
      </p>

      <p>
        <strong>Match Score:</strong> {job.matchCount}
      </p>

      <p>
        <strong>Match Percentage:</strong> {job.matchPercentage}%
      </p>

      <button
        onClick={() => onApply(job._id)}
        disabled={job.status === "Applied"}
        style={{
          padding: "8px 15px",
          cursor: "pointer",
          marginRight: "10px",
        }}
      >
        {job.status === "Applied" ? "Applied" : "Apply"}
      </button>

      <button
        onClick={() => window.open(job.url, "_blank")}
        style={{
          padding: "8px 15px",
          cursor: "pointer",
        }}
      >
        Open Link
      </button>
    </div>
  );
}

export default JobCard;