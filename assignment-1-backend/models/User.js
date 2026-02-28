const mongoose = require("mongoose");

// simple user schema for assignment 1
const userSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
  },
  age: {
    type: Number,
  },a
});

// this will create a "users" collection in MongoDB
const User = mongoose.model("User", userSchema);

module.exports = User;

