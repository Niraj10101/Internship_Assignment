const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/assignment7_db");
    console.log("MongoDB connected for assignment 7");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.send("Assignment 7 - Add User with Validation");
});

// POST /add-user with simple validation
app.post("/add-user", async (req, res) => {
  try {
    const { name, email, age } = req.body;

    console.log("Received user data:", req.body);

    // simple validations using if conditions
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    if (age === undefined || age === null) {
      return res.status(400).json({ message: "Age is required" });
    }

    if (age < 18) {
      return res.status(400).json({ message: "Age must be 18 or above" });
    }

    const user = new User({
      name: name,
      email: email,
      age: age,
    });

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

const PORT = 5006;

app.listen(PORT, () => {
  console.log(`Assignment 7 server running on port ${PORT}`);
});

