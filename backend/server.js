require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const farmerRoutes = require("./routes/farmerRoutes");
const authRoutes = require("./routes/authRoutes");
const farmRoutes = require("./routes/farmRoutes");
const farmProjectRoutes = require("./routes/farmProjectRoutes");
const projectRecordRoutes = require("./routes/projectRecordRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// API ROUTES
app.use("/api/farmers", farmerRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/farms", farmRoutes);
app.use("/api/farm-projects", farmProjectRoutes);
app.use("/api/project-records", projectRecordRoutes);

// HOME ROUTE
app.get("/", (req, res) => {
  res.json({
    message: "BIGFREE AGRI PLATFORM API is running 🚜",
  });
});

// SERVER
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
