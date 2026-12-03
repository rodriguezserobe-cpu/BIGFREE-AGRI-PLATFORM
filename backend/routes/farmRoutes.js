const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createFarm,
  getFarms,
  getFarmById,
  updateFarm,
  deleteFarm,
} = require("../controllers/farmController");

// All routes below require farmer authentication.
router.use(authMiddleware);

// CREATE FARM
router.post("/", createFarm);

// GET ALL FARMS
router.get("/", getFarms);

// GET ONE FARM
router.get("/:id", getFarmById);

// UPDATE FARM
router.put("/:id", updateFarm);

// DELETE FARM
router.delete("/:id", deleteFarm);

module.exports = router;
