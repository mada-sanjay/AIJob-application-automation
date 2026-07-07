require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const matchRoutes = require("./routes/matchRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
// Uncomment after creating resume routes
// const resumeRoutes = require("./routes/resumeRoutes");

const app = express();

const fetchJobs = require("./services/jobFetcher");

connectDB().then(async () => {
  console.log("MongoDB Connected");
  await fetchJobs();
});

app.use(cors());
app.use(express.json());

/* Routes */
app.use("/api/auth", authRoutes);

app.use("/api/jobs", jobRoutes);
app.use("/api/match", matchRoutes);
app.use("/api/resume", resumeRoutes);

// Uncomment after creating resume routes
// app.use("/api/resume", resumeRoutes);

app.get("/", (req, res) => {
  res.send("Job AI Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});