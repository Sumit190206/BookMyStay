const express = require("express");
const router = express.Router();
const User = require("../models/User.js");
const wrapAsync = require("../utils/wrapAsync");
const { default: passportLocalMongoose } = require("passport-local-mongoose");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const { savedRedirectUrl } = require("../middleware.js");
router.get("/signup", (req, res) => {
  res.render("users/signup.ejs");
});
router.post(
  "/signup",
  wrapAsync(async (req, res) => {
    try {
      let { username, email, password } = req.body;
      const newUser = new User({ email, username });
      const registerUser = await User.register(newUser, password);
      console.log(registerUser);
      req.login(registerUser,(err)=>{
        if(err){
          return next(err);
        }
        req.flash("success", "Welcome to BookMyStay");
      res.redirect("/listings");
      })
    } catch (e) {
      req.flash("error", e.message);
      res.redirect("/signup");
    }
  }),
);

// login
router.get("/login", (req, res) => {
  res.render("users/login.ejs");
});
router.post(
  "/login",savedRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  wrapAsync(async (req, res) => {
    req.flash("success", "Welcome Back To BookMyStay !!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
  }),
);


router.get("/logout" , (req,res) =>{
  req.logOut((err)=>{
    if(err) {
      return next(err);
    }
    req.flash("success" , "You are logged out")
    res.redirect("/listings");
  })
})

module.exports = router;
