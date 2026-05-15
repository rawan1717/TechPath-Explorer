const express = require("express");
const router = express.Router();

const {
  getQuizPage,
  saveQuizResult,
  getQuizResults,
  deleteQuizResult
} = require("../controllers/quizController");

// Page route
router.get("/quiz", getQuizPage);

// API routes
router.post("/api/quiz/result", saveQuizResult);
router.get("/api/quiz/result", getQuizResults);
router.delete("/api/quiz/result/:id", deleteQuizResult);

module.exports = router;