require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const farmerRoutes = require("./routes/farmerRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Farmer routes
app.use("/api/farmers", farmerRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "BIGFREE AGRI PLATFORM API is running 🚜",
  });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log("Server running on port ${PORT}");
  });
};

startServer();
