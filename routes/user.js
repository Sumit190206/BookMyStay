const express = require("express");
const router = express.Router();

const wrapAsync = require("../utils/wrapAsync");
const { default: passportLocalMongoose } = require("passport-local-mongoose");
const passport = require("passport");
const { savedRedirectUrl } = require("../middleware.js");

const userController = require("../controllers/user.js");
router.get("/signup",userController.newSignUpForm);
router.post(
  "/signup",
  wrapAsync(userController.newSignup),
);

// login
router.get("/login",userController.newLoginForm );


router.post(
  "/login",savedRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  wrapAsync(userController.loginRoute),
);


router.get("/logout" , userController.logoutRoute);

module.exports = router;
