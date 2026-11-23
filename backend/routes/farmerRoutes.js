const express = require("express");
const Farmer = require("../models/Farmer");

const router = express.Router();

// REGISTER FARMER
router.post("/register", async (req, res) => {
  try {
    const { fullName, email, phone, password, country } = req.body;

    // Check required fields
    if (!fullName || !email || !phone || !password || !country) {
      return res.status(400).json({
        message: "Please provide all required fields.",
      });
    }

    // Check if email already exists
    const existingFarmer = await Farmer.findOne({
      email: email.toLowerCase().trim(),
    });

    if (existingFarmer) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    // Create farmer
    const farmer = new Farmer({
      fullName,
      email,
      phone,
      password,
      country,
    });

    await farmer.save();

    res.status(201).json({
      message: "Farmer account created successfully!",
      farmer: {
        id: farmer._id,
        fullName: farmer.fullName,
        email: farmer.email,
        phone: farmer.phone,
        country: farmer.country,
        accountStatus: farmer.accountStatus,
      },
    });
  } catch (error) {
    console.error("Registration error:", error.message);

    res.status(500).json({
      message: "Server error during registration.",
    });
  }
});

module.exports = router;
