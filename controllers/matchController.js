const User = require("../models/User");
const Job = require("../models/Job");

const { matchJobs } =
require("../services/matchJobs");

const getMatchedJobs =
async (req,res) => {

  try {

    const user =
    await User.findById(
      req.params.userId
    );

    const jobs =
    await Job.find();

    const matched =
    matchJobs(
      user.skills,
      jobs
    );

    res.json(matched);

  } catch(error){

    res.status(500).json({
      message:error.message
    });

  }

};

module.exports = {
  getMatchedJobs
};