const mongoose = require("mongoose");

// basic user schema for assignment 2
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

// this will use the "users" collection
const User = mongoose.model("User", userSchema);

module.exports = User;

