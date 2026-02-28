const mongoose = require("mongoose");

// simple user schema for authentication
const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
  },
  password: String, // this will store hashed password
});

const User = mongoose.model("User", userSchema);

module.exports = User;

