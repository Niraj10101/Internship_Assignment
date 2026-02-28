const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/assignment6_db");
    console.log("MongoDB connected for assignment 6");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.send("Assignment 6 - Search Users API");
});

// GET /search?name=value - search users by name using regex
app.get("/search", async (req, res) => {
  try {
    const nameQuery = req.query.name || "";

    console.log("Searching users with name:", nameQuery);

    // simple regex search on name (case insensitive)
    const users = await User.find({
      name: { $regex: nameQuery, $options: "i" },
    });

    res.json(users);
  } catch (error) {
    console.log("Error in /search:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

const PORT = 5005;

app.listen(PORT, () => {
  console.log(`Assignment 6 server running on port ${PORT}`);
});

