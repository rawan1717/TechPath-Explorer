const express = require("express");
const router = express.Router();

const {
  getExplorePage,
  getPathDetailsPage,
  getAllPaths,
  getPathById
} = require("../controllers/pathController");

// Page routes
router.get("/explore", getExplorePage);
router.get("/paths/:id", getPathDetailsPage);

// API routes
router.get("/api/paths", getAllPaths);
router.get("/api/paths/:id", getPathById);

module.exports = router;