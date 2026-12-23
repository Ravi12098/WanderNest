const User = require("../models/user");

module.exports.renderSignupForm = (req, res) => {
    res.render("users/signup.ejs");
};

module.exports.signup = async (req, res) => {
    // Public signup is disabled for this student portfolio demo.
    // Existing users and the demo account can still log in.
    req.flash("error", "Sign up is disabled on this portfolio demo. Please log in with the demo account shown on the login page.");
    res.redirect("/login");
};

module.exports.renderLoginForm = (req, res) => {
    res.render("users/login.ejs");
};

module.exports.login = async (req, res) => {
        req.flash("success", "Welcome back to WanderNest!");
        let redirectUrl = res.locals.redirectUrl || "/listings";
        res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
      if (err) {  
        return next(err);
      }
      req.flash("success", "you are logged out!");
      res.redirect("/listings");  
    });
};