const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createFarmProject,
  getFarmProjects,
  updateFarmProject,
  deleteFarmProject,
} = require("../controllers/farmProjectController");

// All routes below require farmer authentication.
router.use(authMiddleware);

// CREATE FARM PROJECT
router.post("/", createFarmProject);

// GET PROJECTS FOR A FARM
router.get("/farm/:farmId", getFarmProjects);

// UPDATE FARM PROJECT
router.put("/:projectId", updateFarmProject);

// DELETE FARM PROJECT
router.delete("/:projectId", deleteFarmProject);

module.exports = router;
