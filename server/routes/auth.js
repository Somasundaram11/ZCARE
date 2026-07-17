const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { protect } = require("../middleware/auth");

const router = express.Router();

const JWT_SECRET =
  process.env.JWT_SECRET || "zcare_jwt_secret";

// TEST
router.get("/test", (req, res) => {
  res.json({
    message: "Auth route working",
  });
});

// TOKEN
const generateToken = (id, email) => {
  return jwt.sign(
    { id, email },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
};

const signupHandler = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      age,
      gender,
      password,
    } = req.body;

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(400).json({
        error: "Email already registered",
      });
    }

    const user = await User.create({
      name,
      email,
      phone,
      age,
      gender,
      password,
    });

    const token = generateToken(
      user._id,
      user.email
    );

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user,
    });
  } catch (err) {
    console.error("Signup error:", err);

    res.status(500).json({
      error: err.message,
    });
  }
};

// SIGNUP
router.post("/signup", signupHandler);
router.post("/register", signupHandler);

// ME
router.get("/me", protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        error: "Invalid credentials",
      });
    }

    const isMatch =
      await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        error: "Invalid credentials",
      });
    }

    const token = generateToken(
      user._id,
      user.email
    );

    res.json({
      success: true,
      token,
      user,
    });
  } catch (err) {
    console.error("Login error:", err);

    res.status(500).json({
      error: err.message,
    });
  }
});

module.exports = router;
