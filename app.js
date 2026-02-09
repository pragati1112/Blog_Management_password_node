require("dotenv").config();

const express = require("express");
const app = express();
const connectDB = require("./config/db");
const methodOverride = require("method-override");
const session = require("express-session");
const MongoStore = require("connect-mongo").default || require("connect-mongo");
const mongoose = require("mongoose");
const User = require("./models/User");

connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));

app.use(session({
  secret: 'secret key',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI })
}));

app.use(async (req, res, next) => {
  if (req.session.user_id) {
    res.locals.user = await User.findById(req.session.user_id);
  } else {
    res.locals.user = null;
  }
  next();
});

app.get("/favicon.ico", (req, res) => res.status(204));

const blogRoutes = require("./routes/blogRoutes");
const authRoutes = require("./routes/authRoutes");
app.use("/", blogRoutes);
app.use("/", authRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
