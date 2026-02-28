const mongoose = require("mongoose");

// simple user schema for assignment 3
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

const User = mongoose.model("User", userSchema);

module.exports = User;

