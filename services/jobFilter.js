const allowedRoles = [
  "Full Stack Developer",
  "MERN Developer",
  "React Developer",
  "Node.js Developer",
  "Java Developer",
  "Software Engineer",
  "Associate Software Engineer",
  "Junior Data Analyst",
  "Data Analyst"
];

function shouldApply(job) {
  return allowedRoles.some(role =>
    job.title.toLowerCase().includes(role.toLowerCase())
  );
}

module.exports = { shouldApply };