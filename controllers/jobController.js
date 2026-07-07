const Job = require("../models/Job");
const User = require("../models/User");

// Get All Jobs
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find();

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Apply Job
const applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    job.status = "Applied";

    await job.save();

    res.status(200).json({
      message: "Job Applied Successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Match Jobs with User Skills
const getMatchedJobs = async (req, res) => {
  try {
    const user = await User.findOne({
      email: "sanjaypatelmadha@gmail.com",
    });

    const jobs = await Job.find();

    const matchedJobs = jobs.map((job) => {
      const matches = user?.skills
        ? job.skills.filter((skill) => user.skills.includes(skill)).length
        : 0;

      const matchPercentage =
        job.skills.length > 0
          ? Math.round((matches / job.skills.length) * 100)
          : 0;

      return {
        ...job._doc,
        matchCount: matches,
        matchPercentage,
      };
    });

    res.status(200).json(matchedJobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  getJobs,
  applyJob,
  getMatchedJobs,
};