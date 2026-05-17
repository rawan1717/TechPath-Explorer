const User = require("../models/User");

const registerPage = (req, res) => {
  res.render("login");
};

const loginPage = (req, res) => {
  res.render("login");
};

const profilePage = (req, res) => {
  res.render("profile", {
    user: req.session.user
  });
};

const registerUser = async (req, res) => {
  const user = new User({
    name: req.body.name.trim(),
    email: req.body.email.trim().toLowerCase(),
    password: req.body.password.trim()
  });

  await user.save();

  req.session.user = user;
  req.session.userId=user._id;

  return res.redirect("/profile");
};

const loginUser = async (req, res) => {
  const email = req.body.email.trim().toLowerCase();
  const password = req.body.password.trim();

  console.log("login email:", email);
  console.log("login password:", password);

  const user = await User.findOne({
    email: email,
    password: password
  });

  console.log("user found:", user);

  if(user){
    req.session.user = user;
      req.session.userId=user._id;
    return res.redirect("/profile");
  }

  return res.render("login", {
    error: "Wrong email or password"
  });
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