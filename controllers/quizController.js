const CareerPath = require("../models/CareerPath");
const QuizResult = require("../models/QuizResult");

// Show quiz page
const getQuizPage = async (req, res) => {
  try {
    const paths = await CareerPath.find();

    res.render("quiz", {
      title: "Career Compass Quiz",
      paths
    });
  } catch (error) {
    res.status(500).send("Error loading quiz page");
  }
};

// Save quiz result to MongoDB
const saveQuizResult = async (req, res) => {
  try {

    if (!req.session.userId) {
      return res.status(401).json({
        message: "Login required"
      });
    }

    const {
      recommendedPath,
      recommendedPathTitle,
      answers,
      scoreSummary
    } = req.body;

    const quizResult = await QuizResult.create({
      userId: req.session.userId,
      recommendedPath,
      recommendedPathTitle,
      answers,
      scoreSummary
    });

    res.status(201).json({
      message: "Quiz result saved successfully",
      result: quizResult
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to save quiz result",
      error: error.message
    });
  }
};

// Get quiz results
const getQuizResults = async (req, res) => {
  try {

    if (!req.session.userId) {
      return res.status(401).json({
        message: "Login required"
      });
    }

    const results = await QuizResult.find({
      userId: req.session.userId
    })
      .populate("recommendedPath")
      .sort({ createdAt: -1 });

    res.status(200).json(results);

  } catch (error) {
    res.status(500).json({
      message: "Failed to get quiz results",
      error: error.message
    });
  }
};

// Delete quiz result
const deleteQuizResult = async (req, res) => {
  try {

    if (!req.session.userId) {
      return res.status(401).json({
        message: "Login required"
      });
    }

    const { id } = req.params;

    const deletedResult = await QuizResult.findOneAndDelete({
      _id: id,
      userId: req.session.userId
    });

    if (!deletedResult) {
      return res.status(404).json({
        message: "Quiz result not found"
      });
    }

    res.status(200).json({
      message: "Quiz result deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete quiz result",
      error: error.message
    });
  }
};

module.exports = {
  getQuizPage,
  saveQuizResult,
  getQuizResults,
  deleteQuizResult
};