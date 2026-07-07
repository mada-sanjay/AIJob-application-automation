const axios = require("axios");
const Job = require("../models/Job");

const fetchJobs = async () => {
  try {
    const response = await axios.get(
      "https://arbeitnow.com/api/job-board-api"
    );

    const jobs = response.data.data;

    for (const item of jobs.slice(0, 20)) {
      await Job.updateOne(
        {
          title: item.title,
          company: item.company_name,
        },
        {
          title: item.title,
          company: item.company_name,
          location: item.location,
          url: item.url,
          skills: item.tags || [],
          status: "Found",
        },
        { upsert: true }
      );
    }

    console.log("Jobs synced");
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = fetchJobs;