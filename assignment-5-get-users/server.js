const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/assignment5_db");
    console.log("MongoDB connected for assignment 5");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.send("Assignment 5 - Get Users API");
});

// GET /users - return all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.log("Error in /users:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// GET /user/:id - return single user
app.get("/user/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.log("Error in /user/:id:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

const PORT = 5004;

app.listen(PORT, () => {
  console.log(`Assignment 5 server running on port ${PORT}`);
});

