const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
  {
    pathId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CareerPath",
      required: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Favorite", favoriteSchema);