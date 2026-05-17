const express = require("express");
const router = express.Router();

const Favorite = require("../models/Favorite");
const Note = require("../models/Note");

// Helper: check login
function requireLogin(req, res) {
  if (!req.session.userId) {
    res.status(401).json({
      message: "Login required"
    });
    return false;
  }

  return true;
}

// API: Get dashboard data
router.get("/dashboard", async (req, res) => {
  try {
    if (!requireLogin(req, res)) return;

    const favorites = await Favorite.find({
      userId: req.session.userId
    }).populate("pathId");

    const notes = await Note.find({
      userId: req.session.userId
    }).sort({ createdAt: -1 });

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
    if (!requireLogin(req, res)) return;

    const { pathId } = req.body;

    const existingFavorite = await Favorite.findOne({
      pathId,
      userId: req.session.userId
    });

    if (existingFavorite) {
      return res.json({
        message: "Favorite already exists"
      });
    }

    const newFavorite = new Favorite({
      pathId,
      userId: req.session.userId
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

// API: Delete favorite by path id
// This is used by the Save/Saved button in Explore and Path Details.
router.delete("/favorites/by-path/:pathId", async (req, res) => {
  try {
    if (!requireLogin(req, res)) return;

    const deletedFavorite = await Favorite.findOneAndDelete({
      pathId: req.params.pathId,
      userId: req.session.userId
    });

    if (!deletedFavorite) {
      return res.status(404).json({
        message: "Favorite not found"
      });
    }

    res.json({
      message: "Favorite removed successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error removing favorite"
    });
  }
});

// API: Delete favorite by favorite id
router.delete("/favorites/:id", async (req, res) => {
  try {
    if (!requireLogin(req, res)) return;

    await Favorite.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.userId
    });

    res.json({
      message: "Favorite removed successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error removing favorite"
    });
  }
});

// Form fallback: Remove favorite path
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
    res.status(500).send("Error removing favorite");
  }
});

// API: Get notes
router.get("/notes", async (req, res) => {
  try {
    if (!requireLogin(req, res)) return;

    const notes = await Note.find({
      userId: req.session.userId
    }).sort({ createdAt: -1 });

    res.json({
      notes
    });

  } catch (error) {
    res.status(500).json({
      message: "Error loading notes"
    });
  }
});

// API/Form: Add note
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
    res.status(500).send("Error adding note");
  }
});

// API: Edit note
router.put("/notes/:id", async (req, res) => {
  try {
    if (!requireLogin(req, res)) return;

    const { content } = req.body;

    const updatedNote = await Note.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.session.userId
      },
      {
        content
      },
      {
        new: true
      }
    );

    if (!updatedNote) {
      return res.status(404).json({
        message: "Note not found"
      });
    }

    res.json({
      message: "Note updated successfully",
      note: updatedNote
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating note"
    });
  }
});

// API: Delete note
router.delete("/notes/:id", async (req, res) => {
  try {
    if (!requireLogin(req, res)) return;

    await Note.findOneAndDelete({
      _id: req.params.id,
      userId: req.session.userId
    });

    res.json({
      message: "Note deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting note"
    });
  }
});

module.exports = router;