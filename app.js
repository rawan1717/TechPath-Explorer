const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");
const dns = require("dns");

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const pathRoutes = require("./routes/pathRoutes");
const quizRoutes = require("./routes/quizRoutes");
const session = require("express-session")
const authRoutes = require("./routes/authRoutes")

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({secret:"techpathsecret", resave:false, saveUninitialized:false}))

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

app.use("/api", require("./routes/dashboardRoutes"));

const Favorite = require("./models/Favorite");
const Note = require("./models/Note");

app.get("/dashboard", async (req, res) => {
  try {
    const favorites = await Favorite.find().populate("pathId");
    const notes = await Note.find();

    res.render("dashboard", {
      favorites,
      notes
    });
  } catch (error) {
    res.status(500).send("Error loading dashboard");
  }
});

// Home page
app.get("/", (req, res) => {
  res.render("home", {
    pageTitle: "Home"
  });
});

// Login page
app.get("/login", (req, res) => {
  res.render("login", {
    pageTitle: "Login"
  });
});

// Register page
app.get("/register", (req, res) => {
  res.render("register", {
    pageTitle: "Register"
  });
});

// Profile page
app.get("/profile", (req, res) => {
  res.render("profile", {
    pageTitle: "Profile"
  });
});

// Career paths routes
app.use("/", pathRoutes);

// Quiz routes
app.use("/", quizRoutes);


app.use("/",authRoutes);

const PORT = process.env.PORT || 3000;

// Connect to MongoDB Atlas, then start the server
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