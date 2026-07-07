const axios = require("axios");
const Job = require("../models/Job");

const directLinkJobs = [
  {
    company: "LinkedIn",
    title: "Frontend Developer",
    location: "Bengaluru",
    url: "https://www.linkedin.com/jobs/search/?keywords=Frontend%20Developer&location=Bengaluru",
    source: "LinkedIn",
    skills: ["React", "JavaScript", "CSS", "HTML"],
    status: "Found",
  },
  {
    company: "Naukri",
    title: "Software Engineer",
    location: "Mumbai",
    url: "https://www.naukri.com/software-engineer-jobs-in-mumbai",
    source: "Naukri",
    skills: ["Java", "Spring", "SQL"],
    status: "Found",
  },
  {
    company: "LinkedIn",
    title: "Data Analyst",
    location: "Pune",
    url: "https://www.linkedin.com/jobs/search/?keywords=Data%20Analyst&location=Pune",
    source: "LinkedIn",
    skills: ["SQL", "Power BI", "Excel"],
    status: "Found",
  },
  {
    company: "Naukri",
    title: "Node.js Developer",
    location: "Hyderabad",
    url: "https://www.naukri.com/node-js-developer-jobs-in-hyderabad",
    source: "Naukri",
    skills: ["Node.js", "Express", "MongoDB"],
    status: "Found",
  },
];

const fallbackJobs = [
  {
    company: "TCS",
    title: "React Developer",
    location: "Hyderabad",
    url: "https://example.com/tcs-react",
    source: "Fallback",
    skills: ["React", "JavaScript", "HTML", "CSS"],
    status: "Found",
  },
  {
    company: "Infosys",
    title: "Java Developer",
    location: "Bangalore",
    url: "https://example.com/infosys-java",
    source: "Fallback",
    skills: ["Java", "SQL", "Spring Boot"],
    status: "Found",
  },
  {
    company: "Wipro",
    title: "Data Analyst",
    location: "Pune",
    url: "https://example.com/wipro-data",
    source: "Fallback",
    skills: ["SQL", "Power BI", "Excel"],
    status: "Found",
  },
];

const seedJobs = async (jobs) => {
  for (const job of jobs) {
    await Job.updateOne(
      { url: job.url },
      job,
      { upsert: true }
    );
  }
};

const fetchJobs = async () => {
  console.log("Fetching Indian jobs...");

  try {
    if (!process.env.RAPIDAPI_KEY) {
      throw new Error("No RapidAPI key configured.");
    }

    const response = await axios.get(
      "https://jsearch.p.rapidapi.com/search",
      {
        params: {
          query: "Software Developer jobs in India",
          page: "1",
          num_pages: "1",
        },
        headers: {
          "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
          "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
        },
      }
    );

    const jobs = response.data.data || [];

    await seedJobs(
      jobs.map((item) => ({
        title: item.job_title,
        company: item.employer_name,
        location:
          item.job_city || item.job_state || item.job_country || "India",
        url: item.job_apply_link,
        source: item.job_apply_link?.includes("linkedin")
          ? "LinkedIn"
          : item.job_apply_link?.includes("naukri")
          ? "Naukri"
          : "JobSearchAPI",
        skills: item.job_required_skills || [],
        status: "Found",
      }))
    );

    await seedJobs(directLinkJobs);
    console.log(`${jobs.length} Indian jobs synced successfully.`);
  } catch (error) {
    console.log("RapidAPI fetch failed; seeding fallback jobs.");
    console.log(error.response?.data || error.message);
    await seedJobs([...fallbackJobs, ...directLinkJobs]);
  }
};

module.exports = fetchJobs;
