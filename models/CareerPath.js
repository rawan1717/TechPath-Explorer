const mongoose = require("mongoose");

const careerPathSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true,
      trim: true
    },

    shortDescription: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    skills: {
      type: [String],
      default: []
    },

    tools: {
      type: [String],
      default: []
    },

    projects: {
      type: [String],
      default: []
    },

    difficulty: {
      type: String,
      default: "Beginner Friendly"
    },

    icon: {
      type: String,
      default: "fa-solid fa-code"
    },

    colorClass: {
      type: String,
      default: "blue"
    },

    quizTags: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("CareerPath", careerPathSchema);