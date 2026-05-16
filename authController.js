const User = require("../models/User")

const registerPage = (req,res)=>{
  res.render("register")
}

const loginPage = (req,res)=>{
  res.render("login")
}

const profilePage = (req,res)=>{
  res.render("profile", {
    user:req.session.user
  })
}

const registerUser = async (req,res)=>{

  const user = new User({
    name:req.body.name,
    email:req.body.email,
    password:req.body.password
  })

  await user.save()

  res.redirect("/login")

}

const loginUser = async (req,res)=>{

  const user = await User.findOne({
    email:req.body.email,
    password:req.body.password
  })

  if(user){

    req.session.user = user

    res.redirect("/profile")

  }

  else{

    res.send("wrong email or password")

  }

}

const logoutUser = (req,res)=>{

  req.session.destroy()

  res.redirect("/login")

}

module.exports = {
  registerPage,
  loginPage,
  profilePage,
  registerUser,
  loginUser,
  logoutUser
}