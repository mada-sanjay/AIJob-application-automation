import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        background: "#111827",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>AI Job Assistant</h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Dashboard
        </Link>

        <Link
          to="/resume"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Resume Upload
        </Link>

        <Link
          to="/applied"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Applied Jobs
        </Link>
      </div>
    </div>
  );
}

export default Navbar;