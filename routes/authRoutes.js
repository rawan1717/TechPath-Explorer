const express = require("express");
const passport = require("passport");

const router = express.Router();

const authController = require("../controllers/authController");

function checkLogin(req, res, next) {
  if (req.session.userId) {
    return next();
  }

  return res.redirect("/login");
}

router.get("/register", authController.registerPage);

router.post("/register", authController.registerUser);

router.get("/login", authController.loginPage);

router.post("/login", authController.loginUser);

router.get("/profile", checkLogin, authController.profilePage);

router.get("/logout", authController.logoutUser);

router.get("/auth/google",
  passport.authenticate("google", {
    scope: ["profile", "email"]
  })
);

router.get("/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login"
  }),
  (req, res) => {
    req.session.user = req.user;
    req.session.userId = req.user._id;

    req.session.save(() => {
      res.redirect("/profile");
    });
  }
);

router.get("/auth/github",
  passport.authenticate("github", {
    scope: ["user:email"]
  })
);

router.get("/auth/github/callback",
  passport.authenticate("github", {
    failureRedirect: "/login"
  }),
  (req, res) => {
    req.session.user = req.user;
    req.session.userId = req.user._id;

    req.session.save(() => {
      res.redirect("/profile");
    });
  }
);

module.exports = router;