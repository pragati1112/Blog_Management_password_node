const User = require("../models/User");
const bcrypt = require("bcrypt");

// Show Register Form
exports.getRegister = (req, res) => {
    res.render("auth/register");
};

// Handle Registration
exports.postRegister = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = new User({ username, password });
        await user.save();
        req.session.user_id = user._id;
        res.redirect("/blogs");
    } catch (err) {
        console.error(err);
        res.redirect("/register");
    }
};

// Show Login Form
exports.getLogin = (req, res) => {
    res.render("auth/login");
};

// Handle Login
exports.postLogin = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user) {
            return res.redirect("/login");
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (isMatch) {
            req.session.user_id = user._id;
            res.redirect("/blogs");
        } else {
            res.redirect("/login");
        }
    } catch (err) {
        console.error(err);
        res.redirect("/login");
    }
};

// Handle Logout
exports.logout = (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
};
