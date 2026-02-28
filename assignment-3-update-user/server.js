const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/assignment3_db");
    console.log("MongoDB connected for assignment 3");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.send("Assignment 3 - Update User API");
});

// PUT /update-user/:id
app.put("/update-user/:id", async (req, res) => {
  try {
    const userId = req.params.id;
    const { name, age } = req.body;

    console.log("Updating user:", userId, "with data:", req.body);

    // only update name and age
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name: name,
        age: age,
      },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.log("Error in /update-user/:id:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

const PORT = 5002;

app.listen(PORT, () => {
  console.log(`Assignment 3 server running on port ${PORT}`);
});

