const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser
app.use(cookieParser());

// Routes
const authroutes = require("./routes/auth.routes");

app.use("/api/auth", authroutes);

module.exports = app;