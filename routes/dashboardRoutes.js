const express = require("express");
const router = express.Router();

const Favorite = require("../models/Favorite");
const Note = require("../models/Note");

// Get dashboard data
router.get("/dashboard", async (req, res) => {
  try {
    const favorites = await Favorite.find().populate("pathId");
    const notes = await Note.find();

    res.json({
      favorites,
      notes
    });
  } catch (error) {
    res.status(500).json({
      message: "Error loading dashboard"
    });
  }
});

// Save favorite path
router.post("/favorites", async (req, res) => {
  try {
    const { pathId } = req.body;

    const newFavorite = new Favorite({
      pathId
    });

    await newFavorite.save();

    res.json({
      message: "Favorite saved successfully"
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving favorite"
    });
  }
});

// Add note
router.post("/notes", async (req, res) => {
  try {
    const { content } = req.body;

    const note = new Note({
      content
    });

    await note.save();

    res.redirect("/dashboard");
  } catch (error) {
    res.status(500).json({
      message: "Error adding note"
    });
  }
});

module.exports = router;