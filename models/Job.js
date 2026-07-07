const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true
    },

    title: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    url: {
      type: String,
      default: ""
    },

    source: {
      type: String,
      default: ""
    },

    skills: {
      type: [String],
      default: []
    },

    status: {
      type: String,
      default: "Found"
    },

    matchCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Job", jobSchema);