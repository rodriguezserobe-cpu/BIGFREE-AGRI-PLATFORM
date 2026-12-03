const jwt = require("jsonwebtoken");
const Farmer = require("../models/Farmer");

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication required. Please log in.",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const farmer = await Farmer.findById(decoded.id);

    if (!farmer) {
      return res.status(401).json({
        message: "Farmer account not found.",
      });
    }

    if (farmer.accountStatus !== "active") {
      return res.status(403).json({
        message: "Your account is currently suspended.",
      });
    }

    req.farmer = farmer;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired authentication token.",
    });
  }
};

module.exports = authMiddleware;
