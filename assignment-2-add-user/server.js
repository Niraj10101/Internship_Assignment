const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();

// middlewares
app.use(cors());
app.use(express.json()); // to read JSON body

// connect to MongoDB
async function connectDB() {
  try {
    // change this URL if your MongoDB is different
    await mongoose.connect("mongodb://127.0.0.1:27017/assignment2_db");
    console.log("MongoDB connected for assignment 2");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

connectDB();

// simple route to test server
app.get("/", (req, res) => {
  res.send("Assignment 2 - Add User API");
});

// POST /add-user
app.post("/add-user", async (req, res) => {
  try {
    // read data from request body
    const { name, email, age } = req.body;

    console.log("Received user data:", req.body);

    // create a new user document
    const user = new User({
      name: name,
      email: email,
      age: age,
    });

    // save to MongoDB
    const savedUser = await user.save();

    res.status(201).json({
      message: "User added successfully",
      user: savedUser,
    });
  } catch (error) {
    console.log("Error in /add-user:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

const PORT = 5001; // different port than assignment 1

app.listen(PORT, () => {
  console.log(`Assignment 2 server running on port ${PORT}`);
});

