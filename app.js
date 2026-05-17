const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const dns = require("dns");
const session = require("express-session");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config();

const app = express();

const pathRoutes = require("./routes/pathRoutes");
const quizRoutes = require("./routes/quizRoutes");
const authRoutes = require("./routes/authRoutes");
const isAuthenticated = require("./middleware/authMiddleware");

const Favorite = require("./models/Favorite");
const Note = require("./models/Note");
const QuizResult = require("./models/QuizResult");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  session({
    secret: "techpathsecret",
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 2
    }
  })
);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use("/", authRoutes);
app.use("/api", require("./routes/dashboardRoutes"));

app.get("/dashboard", isAuthenticated, async (req, res) => {
  try {
    const favorites = await Favorite.find({
      userId: req.session.userId
    }).populate("pathId");

    const notes = await Note.find({
      userId: req.session.userId
    }).sort({ createdAt: -1 });

    const quizResult = await QuizResult.findOne({
      userId: req.session.userId
    })
      .populate("recommendedPath")
      .sort({ createdAt: -1 });

    res.render("dashboard", {
      favorites,
      notes,
      quizResult
    });

  } catch (error) {
    console.error("Dashboard error:", error.message);
    res.status(500).send("Error loading dashboard");
  }
});

app.get("/", (req, res) => {
  res.render("home", {
    pageTitle: "Home"
  });
});

app.get("/profile", isAuthenticated, (req, res) => {
  res.render("profile", {
    pageTitle: "Profile",
    user: req.session.user
  });
});

app.use("/", pathRoutes);
app.use("/", isAuthenticated, quizRoutes);

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });