const mongoose = require("mongoose");
const Job = require("./models/Job");

mongoose.connect("mongodb://127.0.0.1:27017/jobai");

async function seed() {
  try {
    // Delete old jobs
    await Job.deleteMany();

    // Insert new jobs
    await Job.insertMany([
      {
        company: "TCS",
        title: "React Developer",
        location: "Hyderabad",
        skills: ["React", "JavaScript", "HTML", "CSS"]
      },
      {
        company: "Infosys",
        title: "Java Developer",
        location: "Bangalore",
        skills: ["Java", "SQL", "Spring Boot"]
      },
      {
        company: "Wipro",
        title: "Data Analyst",
        location: "Pune",
        skills: ["SQL", "Power BI", "Excel"]
      }
    ]);

    console.log("Seeded Successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

seed();