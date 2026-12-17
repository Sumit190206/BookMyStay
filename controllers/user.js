const User = require("../models/User.js");
module.exports.newSignUpForm = (req, res) => {
  res.render("users/signup.ejs");
};
module.exports.newSignup = async (req, res) => {
  try {
    let { username, email, password } = req.body;
    const newUser = new User({ email, username });
    const registerUser = await User.register(newUser, password);
    console.log(registerUser);
    req.login(registerUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to BookMyStay");
      res.redirect("/listings");
    });
  } catch (e) {
    req.flash("error", e.message);
    res.redirect("/signup");
  }
};

module.exports.newLoginForm = (req, res) => {
  res.render("users/login.ejs");
};

module.exports.loginRoute = async (req, res) => {
  req.flash("success", "Welcome Back To BookMyStay !!");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

module.exports.logoutRoute = (req, res) => {
  req.logOut((err) => {
    if (err) {
      return next(err);
    }
    req.flash("success", "You are logged out");
    res.redirect("/listings");
  });
};
