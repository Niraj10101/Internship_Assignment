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
    // use your own MongoDB URL if different
    await mongoose.connect("mongodb://127.0.0.1:27017/assignment1_db");
    console.log("MongoDB connected");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

connectDB();

// simple home route
app.get("/", (req, res) => {
  res.send("Assignment 1 - Simple Express + MongoDB server");
});

// POST /create-user
app.post("/create-user", async (req, res) => {
  try {
    // get data from body
    const { name, email, age } = req.body;

    console.log("Creating user with data:", req.body);

    // create a new user document
    const newUser = new User({
      name: name,
      email: email,
      age: age,
    });

    // save to MongoDB
    const savedUser = await newUser.save();

    // collection will be created automatically when first document is saved
    res.status(201).json({
      message: "User created successfully",
      user: savedUser,
    });
  } catch (error) {
    console.log("Error in /create-user:", error.message);
    res.status(500).json({ message: "Server error" });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

