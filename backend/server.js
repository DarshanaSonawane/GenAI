const express = require("express");
require("dotenv").config();

const app = require("./src/app");
const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.mongo_url);
    console.log("Database connected successfully");
  } catch (error) {
    console.error("Database connection error:", error);
  }
}

connectDB().then(() => {
  app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
  });
});

console.log("checked");