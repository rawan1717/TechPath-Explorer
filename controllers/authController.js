const User = require("../models/User");

const registerPage = (req, res) => {
  res.render("login");
};

const loginPage = (req, res) => {
  res.render("login");
};

const profilePage = (req, res) => {
  if (!req.session.user) {
    return res.redirect("/login");
  }

  res.render("profile", {
    user: req.session.user
  });
};

const registerUser = async (req, res) => {
  try {
    const user = new User({
      name: req.body.name.trim(),
      email: req.body.email.trim().toLowerCase(),
      password: req.body.password.trim()
    });

    await user.save();

    req.session.user = user;
    req.session.userId = user._id;

    return res.redirect("/profile");

  } catch (error) {
    return res.render("login", {
      error: "Registration failed. Please try again."
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password.trim();

    const user = await User.findOne({
      email: email,
      password: password
    });

    if (user) {
      req.session.user = user;
      req.session.userId = user._id;

      return res.redirect("/profile");
    }

    return res.render("login", {
      error: "Wrong email or password"
    });

  } catch (error) {
    return res.render("login", {
      error: "Login failed. Please try again."
    });
  }
};

const logoutUser = (req, res) => {
  req.session.destroy(() => {
    res.redirect("/login");
  });
};

module.exports = {
  registerPage,
  loginPage,
  profilePage,
  registerUser,
  loginUser,
  logoutUser
};