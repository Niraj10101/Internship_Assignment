const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = "mysecretkey"; // simple secret for assignment

async function connectDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/assignment8_db");
    console.log("MongoDB connected for assignment 8");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
  }
}

connectDB();

app.get("/", (req, res) => {
  res.send("Assignment 8 - Simple Auth APIs");
});

// POST /register
app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    console.log("Register data:", req.body);

    // simple checks
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // check if user already exists
    const existingUser = await User.findOne({ email: email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name: name,
      email: email,
      password: hashedPassword,
    });

    const savedUser = await user.save();

    res.status(201).json({
      message: "User registered successfully",
      userId: savedUser._id,
    });
  } catch (error) {
    console.log("Error in /register:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// POST /login
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("Login data:", req.body);

    const user = await User.findOne({ email: email });

    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // create token
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email,
      },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token: token,
    });
  } catch (error) {
    console.log("Error in /login:", error.message);
    res.status(500).json({ message: "Something went wrong" });
  }
});

// simple auth middleware
function authMiddleware(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1]; // "Bearer token"

    if (!token) {
      return res.status(401).json({ message: "Invalid token format" });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    // attach user info to request
    req.user = decoded;

    next();
  } catch (error) {
    console.log("Error in authMiddleware:", error.message);
    res.status(401).json({ message: "Invalid or expired token" });
  }
}

// protected route to test middleware
app.get("/profile", authMiddleware, (req, res) => {
  res.json({
    message: "Protected profile data",
    user: req.user,
  });
});

const PORT = 5007;

app.listen(PORT, () => {
  console.log(`Assignment 8 server running on port ${PORT}`);
});

