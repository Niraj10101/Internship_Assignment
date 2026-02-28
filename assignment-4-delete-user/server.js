const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/assignment4_db");
    console.log("MongoDB connected for assignment 4");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.send("Assignment 4 - Delete User API");
});

// DELETE /delete-user/:id
app.delete("/delete-user/:id", async (req, res) => {
  try {
    const userId = req.params.id;

    console.log("Deleting user:", userId);

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User deleted successfully",
      user: deletedUser,
    });
  } catch (error) {
    console.log("Error in /delete-user/:id:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

const PORT = 5003;

app.listen(PORT, () => {
  console.log(`Assignment 4 server running on port ${PORT}`);
});

