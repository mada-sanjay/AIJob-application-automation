const express = require("express");
const router = express.Router();

const {
  getJobs,
  applyJob,
  getMatchedJobs,
} = require("../controllers/jobController");

router.get("/", getJobs);

router.patch("/:id/apply", applyJob);

router.get("/match", getMatchedJobs);

module.exports = router;