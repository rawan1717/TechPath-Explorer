const express = require("express")

const router = express.Router()

const authController = require("../controllers/authController")

function checkLogin(req,res,next){

  if(req.session.user){

    next()

  }

  else{

    res.redirect("/login")

  }

}

router.get("/register", authController.registerPage)

router.post("/register", authController.registerUser)

router.get("/login", authController.loginPage)

router.post("/login", authController.loginUser)

router.get("/profile", checkLogin, authController.profilePage)

router.get("/logout", authController.logoutUser)

module.exports = router