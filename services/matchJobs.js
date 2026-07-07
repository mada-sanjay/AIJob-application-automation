function matchJobs(userSkills, jobs) {

  const matchedJobs = [];

  jobs.forEach(job => {

    let count = 0;

    job.skills.forEach(skill => {

      if (
        userSkills.includes(skill)
      ) {
        count++;
      }

    });

    // Your rule:
    // 1 or 2 skills match = eligible

    if (count >= 1) {

      matchedJobs.push({
        ...job.toObject(),
        matchCount: count
      });

    }

  });

  return matchedJobs;
}

module.exports = {
  matchJobs
};