import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function ResumeUpload() {
  const [file, setFile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a resume file before uploading.");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await api.post("/resume/upload", formData);
      setSkills(res.data.extractedSkills || []);
      setMessage(res.data.message || "Resume uploaded successfully.");
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Upload failed. Please try again."
      );
    }
  };

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h2>Upload Resume</h2>

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          onClick={handleUpload}
          style={{ marginTop: "10px" }}
        >
          Upload
        </button>

        {message && <p>{message}</p>}

        <h3>Extracted Skills</h3>

        {skills.length === 0 ? (
          <p>No skills extracted yet.</p>
        ) : (
          skills.map((skill, index) => (
            <p key={index}>{skill}</p>
          ))
        )}
      </div>
    </>
  );
}

export default ResumeUpload;