const mongoose = require("mongoose");

const quizResultSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    recommendedPath: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CareerPath",
      required: true
    },

    recommendedPathTitle: {
      type: String,
      required: true
    },

    answers: [
      {
        question: String,
        selectedOption: String,
        tags: [String]
      }
    ],

    scoreSummary: {
      type: Map,
      of: Number,
      default: {}
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("QuizResult", quizResultSchema);