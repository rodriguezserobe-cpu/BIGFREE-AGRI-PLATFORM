const express = require("express");

const { loginFarmer, googleLogin } = require("../controllers/authController");

const router = express.Router();

// Email and password login
router.post("/login", loginFarmer);

// Google login and registration
router.post("/google", googleLogin);

module.exports = router;
