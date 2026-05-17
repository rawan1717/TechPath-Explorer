const express = require("express");
const router = express.Router();

const Favorite = require("../models/Favorite");
const Note = require("../models/Note");

// API: Get dashboard data
router.get("/dashboard", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        message: "Login required"
      });
    }

    const favorites = await Favorite.find({
      userId: req.session.userId
    }).populate("pathId");

    const notes = await Note.find({
      userId: req.session.userId
    });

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

// API: Save favorite path
router.post("/favorites", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        message: "Login required"
      });
    }

    const { pathId } = req.body;

    const existingFavorite = await Favorite.findOne({
      pathId,
      userId: req.session.userId
    });

    if (existingFavorite) {
      return res.redirect("/dashboard");
    }

    const newFavorite = new Favorite({
      pathId,
      userId: req.session.userId
    });

    await newFavorite.save();

    res.redirect("/dashboard");

  } catch (error) {
    res.status(500).json({
      message: "Error saving favorite"
    });
  }
});

// Remove favorite path
router.post("/favorites/remove", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.redirect("/login");
    }

    const { pathId } = req.body;

    await Favorite.findOneAndDelete({
      pathId,
      userId: req.session.userId
    });

    res.redirect("/dashboard");

  } catch (error) {
    res.status(500).json({
      message: "Error removing favorite"
    });
  }
});

// API: Add note
router.post("/notes", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.redirect("/login");
    }

    const { content } = req.body;

    const note = new Note({
      content,
      userId: req.session.userId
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