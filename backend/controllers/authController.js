const Farmer = require("../models/Farmer");
const jwt = require("jsonwebtoken");
const { OAuth2Client } = require("google-auth-library");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Generate JWT token
const generateToken = (farmerId) => {
  return jwt.sign({ id: farmerId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// FARMER LOGIN WITH EMAIL AND PASSWORD
const loginFarmer = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password.",
      });
    }

    const farmer = await Farmer.findOne({
      email: email.toLowerCase().trim(),
    }).select("+password");

    if (!farmer) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    if (farmer.accountStatus !== "active") {
      return res.status(403).json({
        message: "Your account is currently suspended.",
      });
    }

    const isMatch = await farmer.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const token = generateToken(farmer._id);

    res.status(200).json({
      message: "Login successful!",
      token,
      farmer: {
        id: farmer._id,
        fullName: farmer.fullName,
        email: farmer.email,
        phone: farmer.phone,
        country: farmer.country,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);

    res.status(500).json({
      message: "Server error during login.",
    });
  }
};

// GOOGLE LOGIN AND REGISTRATION
const googleLogin = async (req, res) => {
  try {
    const { credential } = req.body;

    if (!credential) {
      return res.status(400).json({
        message: "Google credential is required.",
      });
    }

    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.email || !payload.email_verified) {
      return res.status(401).json({
        message: "Google email could not be verified.",
      });
    }

    const { sub: googleId, email, name, picture } = payload;

    let farmer = await Farmer.findOne({
      $or: [{ googleId }, { email: email.toLowerCase() }],
    });

    if (farmer) {
      if (farmer.accountStatus !== "active") {
        return res.status(403).json({
          message: "Your account is currently suspended.",
        });
      }

      // Link Google to an existing email account.
      if (!farmer.googleId) {
        farmer.googleId = googleId;
      }

      farmer.profilePicture = picture || farmer.profilePicture;

      await farmer.save();
    } else {
      // Create a new Google farmer account.
      farmer = await Farmer.create({
        fullName: name || "Farmer",
        email: email.toLowerCase(),
        googleId,
        profilePicture: picture || "",
      });
    }

    const token = generateToken(farmer._id);

    return res.status(200).json({
      message: "Google login successful!",
      token,
      farmer: {
        id: farmer._id,
        fullName: farmer.fullName,
        email: farmer.email,
        phone: farmer.phone,
        country: farmer.country,
        profilePicture: farmer.profilePicture,
      },
    });
  } catch (error) {
    console.error("Google login error:", error.message);

    return res.status(401).json({
      message: "Google authentication failed.",
    });
  }
};

module.exports = {
  loginFarmer,
  googleLogin,
};
