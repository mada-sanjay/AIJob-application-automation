const fs = require("fs");
const bcrypt = require("bcryptjs");
const pdfParse = require("pdf-parse");
const User = require("../models/User");

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No resume file uploaded",
      });
    }

    const filePath = req.file.path;
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);
    const text = pdfData.text;

    const skills = [
      "React",
      "Java",
      "JavaScript",
      "SQL",
      "Power BI",
      "Excel",
      "Node.js",
      "MongoDB",
      "HTML",
      "CSS",
    ];

    const foundSkills = skills.filter((skill) =>
      text.toLowerCase().includes(skill.toLowerCase())
    );

    const email = process.env.GUEST_USER_EMAIL ||
      "guest@jobassistant.local";

    let user = await User.findOne({ email });

    if (!user) {
      const password = await bcrypt.hash("guestpassword", 10);
      user = await User.create({
        name: "Guest User",
        email,
        password,
        skills: [],
        resume: "",
      });
    }

    user.skills = foundSkills;
    user.resume = req.file.filename;
    await user.save();

    res.json({
      extractedSkills: foundSkills,
      message: "Resume uploaded and skills extracted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  uploadResume,
};